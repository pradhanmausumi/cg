import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Alert
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const EditHospitalityType = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('token');
   const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    fetch(`${baseURL}/hospitality-types/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setFormData({
            name: data.data.name || '',
            description: data.data.description || ''
          });
        } else {
          setError(data.message || 'Failed to fetch hospitality type');
        }
      })
      .catch(() => setError('Error fetching hospitality type'));
  }, [id, token,baseURL]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`${baseURL}/hospitality-types/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess('updated successfully!');
        setTimeout(() => navigate('/hospitality-types/view'), 1000);
      } else {
        setError(result.message || 'Failed to update.');
      }
    } catch {
      setError('Something went wrong');
    }
  };

  return (
    <Box sx={{ width: '70%', height: '80%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={0}>
        Edit Hospitality Type
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={0}>
          <Grid size={12}>
            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>
          <Grid size={12}>
            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              margin="normal"
              multiline
              rows={3}
            />
          </Grid>
          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
              Save
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default EditHospitalityType;
