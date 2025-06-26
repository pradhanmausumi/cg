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
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const CreateCoupon = () => {
  const [formData, setFormData] = useState({
    coupon_code: '',
    hospitality_type_id: '',
    service_id: '',
    category_id: '',
    product_id: '',
    vendor_id: '',
    max_user: '',
    max_limit_per_user: '',
    expiry_date: '',
    status: 'active',
  });

  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [vendors, setVendors] = useState([]);

  const [categoryDisabled, setCategoryDisabled] = useState(true);
  const [productDisabled, setProductDisabled] = useState(true);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const baseURL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    };

    const fetchData = async () => {
      try {
        const [hosp, serv, cats, prods, vends] = await Promise.all([
          axios.get(`${baseURL}/hospitality-types`, { headers }),
          axios.get(`${baseURL}/service-type`, { headers }),
          axios.get(`${baseURL}/category`, { headers }),
          axios.get(`${baseURL}/product`, { headers }),
          axios.get(`${baseURL}/vendors`, { headers }),
        ]);

        if (hosp.data.success) setHospitalityTypes(hosp.data.data);
        if (serv.data.success) setAllServices(serv.data.data);
        if (cats.data.success) setAllCategories(cats.data.data);
        if (prods.data.success) setAllProducts(prods.data.data);
        if (vends.data.success) setVendors(vends.data.data);
      } catch {
        setError('Failed to load data.');
      }
    };

    fetchData();
  }, [baseURL, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    let updated = {
      ...formData,
      [name]: value,
    };

    if (name === 'hospitality_type_id') {
      const filtered = allServices.filter(
        (s) => String(s.hospitality_type_id) === String(value)
      );
      setFilteredServices(filtered);
      updated.service_id = '';
      updated.category_id = '';
      updated.product_id = '';
      setFilteredCategories([]);
      setFilteredProducts([]);
      setCategoryDisabled(true);
      setProductDisabled(true);
    }

    if (name === 'service_id') {
      const filtered = allCategories.filter(
        (cat) => String(cat.product_service_type_id) === String(value)
      );
      setFilteredCategories(filtered);
      updated.category_id = '';
      updated.product_id = '';
      setFilteredProducts([]);
      setCategoryDisabled(false);
      setProductDisabled(true);
    }

    if (name === 'category_id') {
      const filtered = allProducts.filter(
        (prod) => String(prod.category_id) === String(value)
      );
      setFilteredProducts(filtered);
      updated.product_id = '';
      setProductDisabled(false);
    }

    setFormData(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await axios.post(`${baseURL}/coupon`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      if (res.data.success) {
        setSuccess('created successfully!');
        setFormData({
          coupon_code: '',
          hospitality_type_id: '',
          service_id: '',
          category_id: '',
          product_id: '',
          vendor_id: '',
          max_user: '',
          max_limit_per_user: '',
          expiry_date: '',
          status: 'active',
        });
        setFilteredServices([]);
        setFilteredCategories([]);
        setFilteredProducts([]);
        setCategoryDisabled(true);
        setProductDisabled(true);
        setTimeout(() => navigate('/coupons'), 1000);
      } else {
        setError(res.data.message || 'Creation failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    }
  };

  return (
    <Box sx={{ width: '90%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Create Coupon
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid size={6}>
            <TextField
              fullWidth
              label="Coupon Code"
              name="coupon_code"
              value={formData.coupon_code}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Hospitality Type"
              name="hospitality_type_id"
              value={formData.hospitality_type_id}
              onChange={handleChange}
              required
            >
              {hospitalityTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={6}>
            <TextField
              select
              fullWidth
              label="Service Type"
              name="service_id"
              value={formData.service_id}
              onChange={handleChange}
              required
              disabled={!formData.hospitality_type_id}
            >
              {filteredServices.map((s) => (
                <MenuItem key={s.id} value={s.id}>
                  {s.name}
                </MenuItem>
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
              disabled={categoryDisabled}
            >
              {filteredCategories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.category_name}
                </MenuItem>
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
              disabled={productDisabled}
            >
              {filteredProducts.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.product_name}
                </MenuItem>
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
            >
              {vendors.map((v) => (
                <MenuItem key={v.id} value={v.id}>
                  {v.name}
                </MenuItem>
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
              InputLabelProps={{ shrink: true }}
              required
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
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Grid>

          <Grid size={12} display="flex" justifyContent="flex-end">
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default CreateCoupon;
