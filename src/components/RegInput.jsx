import React from 'react';
import { TextField } from '@mui/material';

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

export default RegInput;
