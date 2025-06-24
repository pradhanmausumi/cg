import React, { useState, useEffect } from 'react';
import {
  Box, Typography, TextField, Button, CircularProgress, Grid, Paper
} from '@mui/material';
import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const EditProfile = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    password_confirmation: '',
  });

  const [loading, setLoading] = useState(false);
  // const navigate = useNavigate();
   const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.post(`${baseURL}/me`, {}, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      }
    }).then(res => {
      setForm(prev => ({
        ...prev,
        name: res.data.name || '',
        email: res.data.email || '',
        mobile: res.data.mobile || '',
      }));
    });
  }, [baseURL]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    setLoading(true);
      try {
    const payload = {
      name: form.name,
      email: form.email,
      mobile: form.mobile,
    };
    if (form.password) {
      payload.password = form.password;
      payload.password_confirmation = form.password_confirmation;
    }
      await axios.post(`${baseURL}/updateprofile`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json'
        }
      });
      alert('Profile updated successfully');
    } catch (error) {
      alert('Failed to update profile');
      console.error(error.response?.data || error);
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        width: '80%',
        height: '80%',
        //  border:'1px solid',
        p:1
      }}
    >
      {/* <Box sx={{ p: 6, maxWidth: 1200, }}> */}
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Update Profile
      </Typography>        
      <Grid container spacing={2}>
        <Grid size={12}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            label="Mobile"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            label="Confirm Password"
            name="password_confirmation"
            type="password"
            value={form.password_confirmation}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={12} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? <CircularProgress  /> : 'Save'}
          </Button>
        </Grid>
        </Grid>
      </Box>
    // </Box>
  );
};

export default EditProfile;
