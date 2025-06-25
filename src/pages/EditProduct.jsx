import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Alert,
  TextField,
  Button,
  MenuItem,
  Grid,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    product_name: '',
    hospitality_type_id: '',
    product_service_type_id: '',
    category_id: '',
    description: '',
    image: null,
  });

  const [previewImage, setPreviewImage] = useState('');
  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [allServiceTypes, setAllServiceTypes] = useState([]);
  const [filteredServiceTypes, setFilteredServiceTypes] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  const baseURL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };

    const fetchData = async () => {
      try {
        const [hospRes, serviceRes, catRes, productRes] = await Promise.all([
          axios.get(`${baseURL}/hospitality-types`, { headers }),
          axios.get(`${baseURL}/service-type`, { headers }),
          axios.get(`${baseURL}/category`, { headers }),
          axios.get(`${baseURL}/product/${id}`, { headers }),
        ]);

        if (hospRes.data.success) setHospitalityTypes(hospRes.data.data);
        if (serviceRes.data.success) setAllServiceTypes(serviceRes.data.data);
        if (catRes.data.success) setAllCategories(catRes.data.data);

        if (productRes.data.success) {
          const data = productRes.data.data;
          setForm({
            product_name: data.product_name || '',
            hospitality_type_id: data.hospitality_type_id || '',
            product_service_type_id: data.product_service_type_id || '',
            category_id: data.category_id || '',
            description: data.description || '',
            image: null,
          });
          setPreviewImage(data.image || '');

          const filteredST = serviceRes.data.data.filter(
            (s) => s.hospitality_type_id == data.hospitality_type_id
          );
          setFilteredServiceTypes(filteredST);

          const filteredCats = catRes.data.data.filter(
            (c) => c.product_service_type_id == data.product_service_type_id
          );
          setFilteredCategories(filteredCats);
        } else {
          setError('Product not found.');
        }
      } catch {
        setError('Failed to fetch product or dropdown data.');
      }
    };

    fetchData();
  }, [id, baseURL, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'hospitality_type_id' && {
        product_service_type_id: '',
        category_id: '',
      }),
      ...(name === 'product_service_type_id' && {
        category_id: '',
      }),
    }));

    if (name === 'hospitality_type_id') {
      const filtered = allServiceTypes.filter(
        (s) => s.hospitality_type_id == value
      );
      setFilteredServiceTypes(filtered);
      setFilteredCategories([]);
    }

    if (name === 'product_service_type_id') {
      const filtered = allCategories.filter(
        (c) => c.product_service_type_id == value
      );
      setFilteredCategories(filtered);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm((prev) => ({ ...prev, image: file }));
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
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
    formData.append('hospitality_type_id', form.hospitality_type_id);
    formData.append('product_service_type_id', form.product_service_type_id);
    formData.append('category_id', form.category_id);
    formData.append('description', form.description);
    if (form.image) formData.append('image', form.image);

    try {
      const res = await axios.post(`${baseURL}/product/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setSuccess('updated successfully!');
        setTimeout(() => navigate('/product/view'), 1000);
      } else {
        setError(res.data.message || 'Update failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong while updating.');
    }

    setSubmitting(false);
  };

  return (
    <Box sx={{ width: '80%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Edit Product
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={2}>
          <Grid size={12}>
            <TextField
              label="Product Name"
              name="product_name"
              value={form.product_name}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>

          <Grid size={12}>
            <TextField
              select
              label="Hospitality Type"
              name="hospitality_type_id"
              value={form.hospitality_type_id}
              onChange={handleChange}
              fullWidth
              required
            >
              {hospitalityTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}
            </TextField>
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
              disabled={!form.hospitality_type_id}
            >
              {filteredServiceTypes.map((type) => (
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
              disabled={!form.product_service_type_id}
            >
              {filteredCategories.map((cat) => (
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
              rows={0}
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

          <Grid size={12} sx={{ mt: -5, display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" variant="contained" color="primary" disabled={submitting}>
              {submitting ? 'Updating...' : 'Save'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default EditProduct;
