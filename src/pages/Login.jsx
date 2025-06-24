import React from 'react';
import { CssBaseline, Box, Paper } from '@mui/material';
import LoginForm from '../components/LoginForm';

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
        }}
      >
        <Paper
          elevation={4}
          sx={{
            padding: 4,
            borderRadius: 3,
            maxWidth: 400,
            width: '90%',
          }}
        >
          <LoginForm />
        </Paper>
      </Box>
    </>
  );
};

export default Login;
