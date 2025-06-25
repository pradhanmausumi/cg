import React, { useState } from 'react';
import {
  TextField,
  Button,
  Typography,
  Alert,
  Box,
  FormControlLabel,
  Checkbox,
  Link,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import AnimatedText from '../components/AnimatedText';


const LoginForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const baseURL = import.meta.env.VITE_API_URL;

    try {
      const response = await fetch(`${baseURL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.access_token) {
        const token = data.access_token;
        let decoded;

        try {
          decoded = jwtDecode(token);
        } catch {
          setError('Invalid token received.');
          return;
        }

        const roleId = decoded?.data?.role_id;
        if (roleId === 1) {
          localStorage.setItem('token', token);
          navigate('/dashboard', { replace: true });
        } else {
          setError('Only admin users are allowed to login.');
        }
      } else {
        setError(data.message || 'Login failed. Please check your credentials.');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleLogin}>
      
      <AnimatedText
        text="Welcome Back"
        sx={{
          fontFamily: 'Inter, sans-serif',
          color: 'lightgray',
          fontWeight: 1200,
          letterSpacing: '-0.2px',
          fontSize: '5rem',
        }}
      />


      <Typography variant="body2" align="center" color="text.secondary" mb={3}>
        Login to admin dashboard
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        label="Email"
        name="email"
        type="email"
        fullWidth
        required
        margin="normal"
        value={formData.email}
        onChange={handleChange}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        fullWidth
        required
        margin="normal"
        value={formData.password}
        onChange={handleChange}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 1,
        }}
      >
        <FormControlLabel
          control={<Checkbox color="primary" />}
          label="Remember me"
        />
        <Link href="#" variant="body2">
          Forgot password?
        </Link>
      </Box>

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        disabled={loading}
      >
        {loading ? 'Logging in...' : 'LOGIN'}
      </Button>

      <Typography variant="body2" align="center" sx={{ mt: 2 }}>
        Don’t have an account?{' '}
        <Link href="#" underline="hover">
          Sign up
        </Link>
      </Typography>
    </Box>
  );
};

export default LoginForm;
