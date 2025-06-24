import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Alert,
  TextField,
  Button,
  MenuItem,
  Grid
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    product_name: '',
    product_service_type_id: '',
    category_id: '',
    description: '',
    image: null,
  });

  const [previewImage, setPreviewImage] = useState('');
  const [serviceTypes, setServiceTypes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
   const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    const token = localStorage.getItem('token');

    axios.get(`${baseURL}/service-type`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      if (res.data.success) {
        setServiceTypes(res.data.data);
      }
    });

    axios.get(`${baseURL}/category`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      if (res.data.success) {
        setCategories(res.data.data);
      }
    });

    axios.get(`${baseURL}/product/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      if (res.data.success) {
        const data = res.data.data;
        setForm({
          product_name: data.product_name || '',
          product_service_type_id: data.product_service_type_id || '',
          category_id: data.category_id || '',
          description: data.description || '',
          image: null,
        });
        setPreviewImage(data.image || '');
      } else {
        setError('Product not found.');
      }
    }).catch(() => {
      setError('Failed to fetch product details.');
    });
  }, [id,baseURL]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm(prev => ({ ...prev, image: file }));

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setError('');

    const formData = new FormData();
    formData.append('_method', 'PUT');
    formData.append('product_name', form.product_name);
    formData.append('product_service_type_id', form.product_service_type_id);
    formData.append('category_id', form.category_id);
    formData.append('description', form.description);
    if (form.image) {
      formData.append('image', form.image);
    }

    try {
      const res = await axios.post(`${baseURL}/product/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (res.data.success) {
        setSuccess('Product updated successfully!');
        setTimeout(() => navigate('/product/view'), 1000);
      } else {
        setError(res.data.message || 'Update failed.');
      }
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Something went wrong while updating.');
      }
    }

    setSubmitting(false);
  };

  return (
    <Box sx={{ width: '70%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={0}>
        Edit Product
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={1}>
          <Grid size={12}>
            <TextField
              label="Product Name"
              name="product_name"
              value={form.product_name}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              select
              label="Service Type"
              name="product_service_type_id"
              value={form.product_service_type_id}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              {serviceTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              select
              label="Category"
              name="category_id"
              value={form.category_id}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.category_name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={1}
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
                style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: 4 }}
              />
            </Grid>
          )}

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: -4 }}
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'save'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default EditProduct;
