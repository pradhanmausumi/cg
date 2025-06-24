import React, { useState } from 'react';
import {
  Button,
  CssBaseline,
  Typography,
  Stack,
  Card as MuiCard,
  Divider,
  Link,
  TextField,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import AppTheme from '../shared-theme/AppTheme';
import ColorModeSelect from '../shared-theme/ColorModeSelect';

// Styled Card component
const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  boxShadow: theme.shadows[3],
  backgroundColor: theme.palette.background.paper, // <-- use theme color
  [theme.breakpoints.up('sm')]: {
    width: '450px',
  },
}));

// Container to center the form vertically and horizontally
const SignUpContainer = styled(Stack)(({ theme }) => ({
  display: 'flex',
  minHeight: '100vh',           // Use minHeight for better centering
  width: '100vw',               // Ensure it takes full viewport width
  backgroundColor: theme.palette.background.default,
  justifyContent: 'center',     // Center vertically
  alignItems: 'center',         // Center horizontally
  padding: 0,                   // Remove padding to avoid offset
}));

// Simple reusable input component using MUI TextField
const RegInput = ({ type, name, value, onChange, placeholder }) => (
  <TextField
    type={type}
    name={name}
    value={value}
    onChange={onChange}
    label={placeholder}
    fullWidth
    margin="normal"
    required
  />
);

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    mobile: '',
    role_id: '',
    address: '',
    state: '',
    city: '',
    district: '',
    pincode: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://uat.couplegirl.com/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Registration successful!');
      } else {
        setMessage(JSON.stringify(data.errors));
      }
    } catch {
      setMessage('Something went wrong.');
    }
  };

  return (
    <AppTheme>
      <CssBaseline />
      <ColorModeSelect sx={{ top: '1rem', right: '1rem' }} />

      <SignUpContainer>
        <Card>
          <Typography variant="h4" align="center">
            Register
          </Typography>
          <form onSubmit={handleSubmit}>
            {Object.keys(formData).map((field) => (
              <RegInput
                key={field}
                type={field.includes('password') ? 'password' : 'text'}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder={field.replace(/_/g, ' ')}
              />
            ))}
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
              Register
            </Button>
          </form>
          {message && (
            <Typography color="error" sx={{ textAlign: 'center', mt: 2 }}>
              {message}
            </Typography>
          )}
          <Divider sx={{ my: 2 }} />
          <Typography sx={{ textAlign: 'center' }}>
            Already have an account?{' '}
            <Link
              component={RouterLink}
              to="/login"
              variant="body2"
              sx={{ cursor: 'pointer' }}
            >
              Sign in
            </Link>
          </Typography>
        </Card>
      </SignUpContainer>
    </AppTheme>
  );
}
