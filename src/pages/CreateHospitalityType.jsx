import React, { useState } from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Grid
} from '@mui/material';
import axios from 'axios';
import {useNavigate } from 'react-router-dom';


const CreateHospitalityType = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token'); 

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const baseURL = import.meta.env.VITE_API_URL;


    try {
      const response = await axios.post(
        `${baseURL}/hospitality-types`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          }
        }
      );

      if (response.data.success) {
        setSuccess('created successfully!');
        setFormData({ name: '', description: '' });
        setTimeout(() => navigate('/hospitality-types/view'), 1000);

      } else {
        setError(response.data.message || 'Creation failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    }
  };

  return (
    <Box sx={{ width: '70%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Create Hospitality
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
            />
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
            />
          </Grid>

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button variant="contained" type="submit">
              Save
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default CreateHospitalityType;
