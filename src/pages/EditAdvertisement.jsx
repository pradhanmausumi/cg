import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Alert,
  TextField,
  Button,
  Grid,
  CircularProgress,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditAdvertisement = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    image: null,
  });

  const [previewImage, setPreviewImage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  // Use the live UAT URL as provided
  const baseURL = 'https://uat.couplegirl.com/api';
  const token = localStorage.getItem('token');

  // Fetch today's advertisements and select by ID
  useEffect(() => {
    const fetchAdvertisement = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${baseURL}/todayAdvertise`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success) {
          const advertisement = res.data.data.find(ad => String(ad.id) === String(id));
          if (advertisement) {
            setForm({
              title: advertisement.title || '',
              description: advertisement.description || '',
              image: null,
            });
            setPreviewImage(advertisement.image || '');
          } else {
            setError('Advertisement not found.');
          }
        } else {
          setError('Failed to fetch advertisements.');
        }
      } catch (err) {
        setError('Failed to fetch advertisement.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAdvertisement();
  }, [id, baseURL, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm((prev) => ({ ...prev, image: file }));

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setError('');

    const formData = new FormData();
    // Laravel expects id for update endpoint
    formData.append('id', id);
    formData.append('title', form.title);
    formData.append('description', form.description);
    if (form.image) {
      formData.append('image', form.image);
    }

    try {
      const res = await axios.post(`${baseURL}/api/updateAdvertise`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setSuccess('Advertisement updated successfully!');
        setTimeout(() => navigate('/advertisements'), 1000);
      } else {
        setError(res.data.message || 'Update failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong while updating.');
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <Box p={4} display="flex" justifyContent="center" alignItems="center">
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading advertisement...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '70%', height: 'auto', p: 2 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Edit Advertisement
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              margin="normal"
            />
          </Grid>
          <Grid item xs={12}>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <Typography variant="caption" display="block" gutterBottom>
              Select a new image only if you want to replace the current one.
            </Typography>
          </Grid>
          {previewImage && (
            <Grid item xs={12}>
              <Typography variant="body2" gutterBottom>
                Current Image:
              </Typography>
              <img
                src={previewImage}
                alt="Preview"
                style={{
                  width: '120px',
                  height: '120px',
                  objectFit: 'cover',
                  borderRadius: 4,
                  marginTop: 4,
                }}
              />
            </Grid>
          )}
          <Grid item xs={12} display="flex" justifyContent="flex-end">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Save'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default EditAdvertisement;