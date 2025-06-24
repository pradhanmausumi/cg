import React, { useEffect, useState } from 'react';
import {
    Box, TextField, Button, Typography, Alert, MenuItem, Grid
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditCoupon = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const [form, setForm] = useState({
        coupon_code: '',
        service_id: '',
        category_id: '',
        product_id: '',
        vendor_id: '',
        max_user: '',
        max_limit_per_user: '',
        expiry_date: '',
        status: 'active',
    });

    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [vendors, setVendors] = useState([]);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const baseURL = import.meta.env.VITE_API_URL;


    // Load dropdowns and coupon data
    useEffect(() => {
        const fetchDropdowns = async () => {
            try {
                const [serviceRes, categoryRes, productRes, vendorRes, couponRes] = await Promise.all([
                    axios.get(`${baseURL}/service-type`, { headers: { Authorization: `Bearer ${token}` } }),
                    axios.get(`${baseURL}/category`, { headers: { Authorization: `Bearer ${token}` } }),
                    axios.get(`${baseURL}/product`, { headers: { Authorization: `Bearer ${token}` } }),
                    axios.get(`${baseURL}/vendors`, { headers: { Authorization: `Bearer ${token}` } }),
                    axios.get(`${baseURL}/coupon/${id}`, { headers: { Authorization: `Bearer ${token}` } })
                ]);

                if (serviceRes.data.success) setServices(serviceRes.data.data);
                if (categoryRes.data.success) setCategories(categoryRes.data.data);
                if (productRes.data.success) setProducts(productRes.data.data);
                if (vendorRes.data.success) setVendors(vendorRes.data.data);

                if (couponRes.data.success) {
                    const c = couponRes.data.data;
                    setForm({
                        coupon_code: c.coupon_code || '',
                        service_id: c.service_id || '',
                        category_id: c.category_id || '',
                        product_id: c.product_id || '',
                        vendor_id: c.vendor_id || '',
                        max_user: c.config?.max_user || '',
                        max_limit_per_user: c.config?.max_limit_per_user || '',
                        expiry_date: c.config?.expiry_date || '',
                        status: c.config?.status || 'inactive',
                    });
                } else {
                    setError('Coupon not found.');
                }
            } catch (err) {
                console.error(err);
                setError('Something went wrong while loading data.');
            }
        };

        fetchDropdowns();
    }, [id, token,baseURL]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const res = await axios.put(`${baseURL}/coupon/${id}`, form, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (res.data.success) {
                setSuccess('Coupon updated successfully!');
                setTimeout(() => navigate('/coupons'), 1000);
            } else {
                setError(res.data.message || 'Update failed.');
            }
        } catch (err) {
            console.error(err);
            setError('Something went wrong while updating.');
        }
    };

    return (
        <Box sx={{ width: '70%', p: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Edit Coupon</Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                    <Grid size={6}>
                        <TextField
                            label="Coupon Code"
                            name="coupon_code"
                            value={form.coupon_code}
                            onChange={handleChange}
                            fullWidth
                            required
                        />
                    </Grid>

                    <Grid size={6}>
                        <TextField select fullWidth label="Service" name="service_id" value={form.service_id} onChange={handleChange} required>
                            {services.map(service => (
                                <MenuItem key={service.id} value={service.id}>{service.name}</MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid size={6}>
                        <TextField select fullWidth label="Category" name="category_id" value={form.category_id} onChange={handleChange} required>
                            {categories.map(cat => (
                                <MenuItem key={cat.id} value={cat.id}>{cat.category_name}</MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid size={6}>
                        <TextField select fullWidth label="Product" name="product_id" value={form.product_id} onChange={handleChange} required>
                            {products.map(p => (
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
                            value={form.vendor_id}
                            onChange={handleChange}
                            required
                        >
                            {vendors.map(vendor => (
                                <MenuItem key={vendor.id} value={vendor.id}>
                                    {vendor.name}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    <Grid size={6}>
                        <TextField label="Max User" name="max_user" value={form.max_user} onChange={handleChange} type="number" fullWidth required />
                    </Grid>

                    <Grid size={6}>
                        <TextField label="Max Per User" name="max_limit_per_user" value={form.max_limit_per_user} onChange={handleChange} type="number" fullWidth required />
                    </Grid>

                    <Grid size={6}>
                        <TextField label="Expiry Date" name="expiry_date" value={form.expiry_date} onChange={handleChange} type="date" InputLabelProps={{ shrink: true }} fullWidth required />
                    </Grid>

                    <Grid size={6}>
                        <TextField select fullWidth label="Status" name="status" value={form.status} onChange={handleChange} required>
                            <MenuItem value="active">Active</MenuItem>
                            <MenuItem value="inactive">Inactive</MenuItem>
                        </TextField>
                    </Grid>

                    <Grid size={12} display="flex" justifyContent="flex-end">
                        <Button variant="contained" color="primary" type="submit">
                            Save
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Box>
    );
};

export default EditCoupon;
