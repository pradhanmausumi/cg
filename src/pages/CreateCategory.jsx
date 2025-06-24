import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  MenuItem,
  Grid,
  Autocomplete
} from '@mui/material';

const CreateCategory = () => {
  const [formData, setFormData] = useState({
    category_name: '',
    product_service_type_id: '',
    description: '',
  });

  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('token');
   const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    fetch(`${baseURL}/service-type`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setServiceTypes(data.data);
        } else {
          setError('Failed to load service types');
        }
      })
      .catch(() => {
        setError('Error fetching service types');
      });
  }, [token, baseURL]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setImage(selectedFile);
      setPreviewImage(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
        const baseURL = import.meta.env.VITE_API_URL;


    const data = new FormData();
    data.append('category_name', formData.category_name);
    data.append('product_service_type_id', formData.product_service_type_id);
    data.append('description', formData.description);
    if (image) data.append('image', image);

    try {
      const res = await fetch(`${baseURL}category`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess('Category created successfully!');
        setFormData({
          category_name: '',
          product_service_type_id: '',
          description: '',
        });
        setImage(null);
        setPreviewImage(null);
      } else {
        setError(result.message || 'Failed to create category.');
      }
    } catch {
      setError('Something went wrong.');
    }
  };

  return (
    <Box
      sx={{
        width: '70%',
        height: '80%',
        p: 1,
      }}
    >
      <Typography variant="h6" fontWeight="bold" mb={0}>
        Create Category
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Box
        component="form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        sx={{ width: '100%' }}
      >
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Category Name"
              name="category_name"
              value={formData.category_name}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <Autocomplete
              options={serviceTypes}
              getOptionLabel={(option) => option.name || ''}
              value={
                serviceTypes.find((type) => type.id === formData.product_service_type_id) || null
              }
              onChange={(event, newValue) => {
                setFormData((prev) => ({
                  ...prev,
                  product_service_type_id: newValue ? newValue.id : '',
                }));
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Service"
                  fullWidth
                  required
                  margin="normal"
                />
              )}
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
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </Grid>

          {previewImage && (
            <Grid size={12}>
              <img
                src={previewImage}
                alt="Preview"
                style={{
                  width: '75px',
                  height: '75px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                }}
              />
            </Grid>
          )}

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default CreateCategory;
