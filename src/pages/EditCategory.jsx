import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Alert,
  TextField,
  Button,
  MenuItem,
  Grid,
  CircularProgress,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    category_name: '',
    product_service_type_id: '',
    hospitality_type_id: '',
    description: '',
    image: null,
  });

  const [previewImage, setPreviewImage] = useState('');
  const [serviceTypes, setServiceTypes] = useState([]);
  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const baseURL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  // Fetch hospitality types & category details
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [hospRes, categoryRes] = await Promise.all([
          axios.get(`${baseURL}/hospitality-types`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${baseURL}/category/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (hospRes.data.success) setHospitalityTypes(hospRes.data.data);

        if (categoryRes.data.success) {
          const data = categoryRes.data.data;
          setForm({
            category_name: data.category_name || '',
            product_service_type_id: data.product_service_type_id || '',
            hospitality_type_id: data.hospitality_type_id || '',
            description: data.description || '',
            image: null,
          });
          setPreviewImage(data.image || '');
        } else {
          setError('Category not found.');
        }
      } catch {
        setError('Failed to fetch data.');
      }
    };

    fetchInitialData();
  }, [id, baseURL, token]);

  // Fetch service types based on selected hospitality type
  useEffect(() => {
    if (!form.hospitality_type_id) {
      setServiceTypes([]);
      return;
    }

    const fetchServices = async () => {
      try {
        const res = await axios.get(
          `${baseURL}/service-type?hospitality_type_id=${form.hospitality_type_id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.data.success) {
          setServiceTypes(res.data.data);
        } else {
          setError('Failed to load service types');
        }
      } catch {
        setError('Error fetching service types');
      }
    };

    fetchServices();
  }, [form.hospitality_type_id, baseURL, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'hospitality_type_id' && { product_service_type_id: '' }), // reset service on hospitality change
    }));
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
    formData.append('_method', 'PUT');
    formData.append('category_name', form.category_name);
    formData.append('product_service_type_id', form.product_service_type_id);
    formData.append('hospitality_type_id', form.hospitality_type_id);
    formData.append('description', form.description);
    if (form.image) formData.append('image', form.image);

    try {
      const res = await axios.post(`${baseURL}/category/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setSuccess('updated successfully!');
        setTimeout(() => navigate('/categories'), 1000);
      } else {
        setError(res.data.message || 'Update failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong while updating.');
    }

    setSubmitting(false);
  };

  return (
    <Box sx={{ width: '70%', height: 'auto', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={0}>
        Edit Category
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={0}>
          <Grid size={12}>
            <TextField
              label="Category Name"
              name="category_name"
              value={form.category_name}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              select
              label="Hospitality Type"
              name="hospitality_type_id"
              value={form.hospitality_type_id}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              {hospitalityTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              select
              label="Service Type"
              name="product_service_type_id"
              value={form.product_service_type_id}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
              disabled={!form.hospitality_type_id}
            >
              {serviceTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={1}
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </Grid>

          {previewImage && (
            <Grid size={12}>
              <img
                src={previewImage}
                alt="Preview"
                style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: 4,
                  marginTop: 4,}}
              />
            </Grid>
          )}

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={submitting}
              sx={{ mt: -2 }}
            >
              {submitting ? 'Updating...' : 'Save'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default EditCategory;
