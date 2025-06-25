import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Grid,
  Autocomplete,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CreateServiceType = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    hospitality_type_id: '',
  });

  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const baseURL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${baseURL}/hospitality-types`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setHospitalityTypes(data.data);
        } else {
          setError('Failed to load hospitality types');
        }
      })
      .catch(() => {
        setError('Error fetching hospitality types');
      });
  }, [token, baseURL]);

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAutocompleteChange = (e, newValue) => {
    setFormData((prev) => ({
      ...prev,
      hospitality_type_id: newValue ? newValue.id : '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`${baseURL}/service-type`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess('Created successfully!');
        setTimeout(() => navigate('/service-types/view'), 1000);
        setFormData({
          name: '',
          description: '',
          hospitality_type_id: '',
        });
      } else {
        setError(data.message || 'Failed to create service type.');
      }
    } catch {
      setError('Something went wrong.');
    }
  };

  return (
    <Box sx={{ width: '70%', height: '70%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={0}>
        Create Service
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={0}>
          <Grid size={12}>
            <TextField
              label="Service Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <Autocomplete
              options={hospitalityTypes}
              getOptionLabel={(option) => option.name || ''}
              value={
                hospitalityTypes.find((type) => type.id === formData.hospitality_type_id) || null
              }
              onChange={handleAutocompleteChange}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Hospitality Type"
                  required
                  margin="normal"
                  fullWidth
                />
              )}
            />
          </Grid>

          <Grid size ={12}>
            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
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

export default CreateServiceType;
