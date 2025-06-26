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

const CreateCategory = () => {
  const [formData, setFormData] = useState({
    category_name: '',
    hospitality_type_id: '',
    product_service_type_id: '',
    description: '',
  });

  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const baseURL = import.meta.env.VITE_API_URL;

  // Fetch hospitality types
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

  // Fetch service types when hospitality type changes
  useEffect(() => {
    if (!formData.hospitality_type_id) {
      setServiceTypes([]);
      return;
    }

    fetch(`${baseURL}/service-type?hospitality_type_id=${formData.hospitality_type_id}`, {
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
  }, [formData.hospitality_type_id, token, baseURL]);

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

    const data = new FormData();
    data.append('category_name', formData.category_name);
    data.append('hospitality_type_id', formData.hospitality_type_id);
    data.append('product_service_type_id', formData.product_service_type_id);
    data.append('description', formData.description);
    if (image) data.append('image', image);

    try {
      const res = await fetch(`${baseURL}/category`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess('Created successfully!');
        setTimeout(() => navigate('/categories'), 1000);
        setFormData({
          category_name: '',
          hospitality_type_id: '',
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

      <Box component="form" onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={0}>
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
              options={hospitalityTypes}
              getOptionLabel={(option) => option.name || ''}
              value={
                hospitalityTypes.find((ht) => ht.id === formData.hospitality_type_id) || null
              }
              onChange={(event, newValue) => {
                setFormData((prev) => ({
                  ...prev,
                  hospitality_type_id: newValue ? newValue.id : '',
                  product_service_type_id: '', // reset service when hospitality changes
                }));
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Hospitality Type"
                  fullWidth
                  required
                  margin="normal"
                />
              )}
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
              disabled={!formData.hospitality_type_id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Service Type"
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
                  borderRadius: 4,
                  marginTop: 4,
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
