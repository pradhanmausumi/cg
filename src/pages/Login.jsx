import React from 'react';
import { Grid, Box, CssBaseline, Paper } from '@mui/material';
import LoginForm from '../components/LoginForm';
import loginImage from '../assets/images/banner.png';

const Login = () => {
  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          height: '100vh',
          width: '100vw',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f0f2f5',
          p: { xs: 2, md: 0 }, // padding for mobile spacing
        }}
      >
        <Paper
          elevation={4}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            width: '100%',
            maxWidth: 1120,
            height: { xs: 'auto', md: 580 },
            borderRadius: 4,
            overflow: 'hidden',
          }}
        >
          {/* Left: Form */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 2, md: 0 },
              backgroundColor: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LoginForm />
          </Box>

          {/* Right: Image (hidden on mobile) */}
          <Box
            sx={{
              flex: 1,
              p:0.8,
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#fafafa',
            }}
          >
            <Box
              component="img"
              src={loginImage}
              alt="Login Visual"
              sx={{
                width: '100%',
                height: '100%',
                borderRadius: 3,
                objectFit: 'cover',
              }}
            />
          </Box>
        </Paper>
      </Box>
    </>
  );
};

export default Login;
