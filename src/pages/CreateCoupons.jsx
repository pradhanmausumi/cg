import React, { useEffect, useState } from 'react';
import {
  TextField,
  MenuItem,
  Button,
  Box,
  Typography,
  Alert,
  Grid,
} from '@mui/material';

const CreateCoupon = () => {
  const [formData, setFormData] = useState({
    coupon_code: '',
    product_id: '',
    category_id: '',
    service_id: '',
    vendor_id: '',
    max_user: '',
    max_limit_per_user: '',
    expiry_date: '',
    status: 'active',
  });

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [categoryDisabled, setCategoryDisabled] = useState(true);
const [productDisabled, setProductDisabled] = useState(true);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('token');
   const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    };

    const fetchData = async (endpoint, setter) => {
      try {
        const res = await fetch(`${baseURL}/${endpoint}`, { headers });
        const json = await res.json();
        if (json.success) setter(json.data);
      } catch (err) {
        console.error(`Error fetching ${endpoint}:`, err);
      }
    };

    fetchData('service-type', setServices);
    fetchData('vendors', setVendors);
  }, [token,baseURL]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    };

    if (name === 'service_id') {
      try {
        const res = await fetch(`${baseURL}/category?service_type_id=${value}`, { headers });
        const json = await res.json();
        if (json.success) {
          setCategories(json.data);
          setFormData(prev => ({ ...prev, category_id: '', product_id: '' }));
          setProducts([]);
          setCategoryDisabled(false); 
          setProductDisabled(true);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    }

    if ((name === 'category_id' || name === 'service_id') && updatedForm.service_id && updatedForm.category_id) {
      try {
        const res = await fetch(
          `${baseURL}/product?service_type_id=${updatedForm.service_id}&category_id=${updatedForm.category_id}`,
          { headers }
        );
        const json = await res.json();
        if (json.success) setProducts(json.data);
        setProductDisabled(false);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`${baseURL}/coupon`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess('Created successfully!');
        setFormData({
          coupon_code: '',
          product_id: '',
          category_id: '',
          service_id: '',
          vendor_id: '',
          max_user: '',
          max_limit_per_user: '',
          expiry_date: '',
          status: 'active',
        });
        setCategories([]);
        setProducts([]);
      } else {
        setError(result.message || 'Failed to create coupon.');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong.');
    }
  };

  return (
    <Box sx={{ width: '90%', height: '90%', m: 0, p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Create Coupon
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={1}>
          <Grid size={6}>
            <TextField
              fullWidth
              label="Coupon Code"
              name="coupon_code"
              value={formData.coupon_code}
              onChange={handleChange}
              required
              margin="normal"
            />
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Service"
              name="service_id"
              value={formData.service_id}
              onChange={handleChange}
              required
              margin="normal"
              // disabled={!formData.service_id}

            >
              {services.map((s) => (
                <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Category"
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              required
              margin="normal"
              disabled={categoryDisabled}

            >
              {categories.map((c) => (
                <MenuItem key={c.id} value={c.id}>{c.category_name}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Product"
              name="product_id"
              value={formData.product_id}
              onChange={handleChange}
              required
              margin="normal"
              disabled={productDisabled}

            >
              {products.map((p) => (
                <MenuItem key={p.id} value={p.id}>{p.product_name}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Vendor"
              name="vendor_id"
              value={formData.vendor_id}
              onChange={handleChange}
              required
              margin="normal"
            >
              {vendors.map((v) => (
                <MenuItem key={v.id} value={v.id}>{v.name}</MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Max Users"
              name="max_user"
              type="number"
              value={formData.max_user}
              onChange={handleChange}
              required
              margin="normal"
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Max Per User"
              name="max_limit_per_user"
              type="number"
              value={formData.max_limit_per_user}
              onChange={handleChange}
              required
              margin="normal"
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Expiry Date"
              name="expiry_date"
              type="date"
              value={formData.expiry_date}
              onChange={handleChange}
              required
              margin="normal"
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              margin="normal"
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Grid>

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
              Save
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default CreateCoupon;
