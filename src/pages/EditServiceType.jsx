import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Grid,
  MenuItem
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const EditServiceType = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    hospitality_type_id: '',
  });

  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    // Fetch all hospitality types for dropdown
    fetch(`${baseURL}/hospitality-types`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setHospitalityTypes(data.data);
        } else {
          setError('Failed to load hospitality types.');
        }
      })
      .catch(() => setError('Error loading hospitality types.'));
  }, [token,baseURL]);

  useEffect(() => {
    // Fetch service type to edit
    fetch(`${baseURL}/service-type/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setFormData({
            name: data.data.name || '',
            description: data.data.description || '',
            hospitality_type_id: data.data.hospitality_type_id || '',
          });
        } else {
          setError('Failed to load service type.');
        }
      })
      .catch(() => setError('Error fetching service type.'));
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
      const res = await fetch(`${baseURL}/service-type/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess('Updated successfully!');
        setTimeout(() => navigate('/service-types/view'), 1000);
      } else {
        setError(data.message || 'Failed to update service type.');
      }
    } catch {
      setError('Something went wrong.');
    }
  };

  return (
    <Box sx={{ width: '70%', height: '80%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Edit Service
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={1}>
          <Grid size={12}>
            <TextField
              label="Service Type Name"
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
              select
              label="Hospitality Type"
              name="hospitality_type_id"
              value={formData.hospitality_type_id}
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
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              margin="normal"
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

export default EditServiceType;
