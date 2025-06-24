import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Grid,
  Paper,
  Button,
  useTheme,
  useMediaQuery
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    axios.post(`${baseURL}/me`, {}, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      }
    }).then(res => {
      setProfileData(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [baseURL]);

  if (loading) return <Loader />;
  if (!profileData) return <Box>Error loading profile.</Box>;

  const avatarUrl = profileData.profile_image || 'https://cdn-icons-png.flaticon.com/512/147/147144.png';
  const roleName = profileData.role_id === 1 ? 'Admin' : 'User';

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
        bgcolor: '#f0f8ff',
        px: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          width: '100%',
          maxWidth: 1000,
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        {/* Left Side */}
        <Box
          sx={{
            width: isMobile ? '100%' : '30%',
            borderRight: isMobile ? 'none' : '1px solid #eee',
            borderBottom: isMobile ? '1px solid #eee' : 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3,
          }}
        >
          <Avatar src={avatarUrl} sx={{ width: 100, height: 100, mb: 2 }} />
          <Typography variant="h6">{profileData.name || 'N/A'}</Typography>
          <Typography variant="body2" color="text.secondary">{roleName}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {profileData.city || 'N/A'}, {profileData.state || 'N/A'}
          </Typography>

          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button size="small" variant="contained" color="primary">Follow</Button>
            <Button size="small" variant="outlined" color="primary">Message</Button>
          </Box>
        </Box>

        {/* Right Side */}
        <Box
          sx={{
            width: isMobile ? '100%' : '70%',
            p: 3,
          }}
        >
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography variant="subtitle2" color="text.secondary">Full Name</Typography>
              <Typography>{profileData.name || 'N/A'}</Typography>
            </Grid>
            <Grid size={12}>
              <Typography variant="subtitle2" color="text.secondary">Email</Typography>
              <Typography>{profileData.email || 'N/A'}</Typography>
            </Grid>
            <Grid size={12} >
              <Typography variant="subtitle2" color="text.secondary">Mobile</Typography>
              <Typography>{profileData.mobile || 'N/A'}</Typography>
            </Grid>
            <Grid size={12}>
              <Typography variant="subtitle2" color="text.secondary">Address</Typography>
              <Typography>
                {profileData.address || 'N/A'}, {profileData.city || ''}, {profileData.state || ''}
              </Typography>
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button variant="contained" color="primary" onClick={() => {
              setLoading(true);
              navigate('/edit-profile')
            }}>
              Edit
            </Button>
            <Button variant="outlined" color="primary" onClick={() => {
              setLoading(true);
              navigate('/dashboard')
            }}>
              Go Home
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Profile;
