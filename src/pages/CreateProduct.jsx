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

const CreateProduct = () => {
  const [formData, setFormData] = useState({
    product_name: '',
    product_service_type_id: '',
    category_id: '',
    description: '',
    image: null,
  });

  const [serviceTypes, setServiceTypes] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [categoryDisabled, setCategoryDisabled] = useState(true);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    };

    fetch('http://coupon.com/api/service-type', { headers })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setServiceTypes(json.data);
      });

    fetch('http://coupon.com/api/category', { headers })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setAllCategories(json.data);
      });
  }, [token]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    const updatedValue = name === 'image' ? files[0] : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
      ...(name === 'product_service_type_id' && {
        category_id: '',
      }),
    }));

    if (name === 'product_service_type_id') {
      const filtered = allCategories.filter(
        (cat) => cat.product_service_type_id == value
      );
      setFilteredCategories(filtered);
      setCategoryDisabled(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
        const baseURL = import.meta.env.VITE_API_URL;


    const payload = new FormData();
    for (const key in formData) {
      payload.append(key, formData[key]);
    }

    try {
      const res = await fetch(`${baseURL}/product`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccess('created successfully!');
        setFormData({
          product_name: '',
          product_service_type_id: '',
          category_id: '',
          description: '',
          image: null,
        });
        setFilteredCategories([]);
        setCategoryDisabled(true);
      } else {
        setError(result.message || 'Failed to create product.');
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
        Create Product
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={1}>
          <Grid size={12}>
            <TextField
              fullWidth
              label="Product Name"
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              required
              margin="normal"
            />
          </Grid>

          <Grid size ={12}>
            <TextField
              select
              fullWidth
              label="Service"
              name="product_service_type_id"
              value={formData.product_service_type_id}
              onChange={handleChange}
              required
              margin="normal"
            >
              {serviceTypes.map((s) => (
                <MenuItem key={s.id} value={s.id}>
                  {s.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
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
              {filteredCategories.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.category_name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={3}
              margin="normal"
            />
          </Grid>

           <Grid size={12}>
                      <input type="file" accept="image/*" onChange={handleChange} />
                    </Grid>
            {formData.image && (
              <Typography variant="body2" sx={{ mt:2 }}>
                Selected: {formData.image.name}
              </Typography>
            )}

          <Grid size={12} display="flex" justifyContent="flex-end" alignItems="center">
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
          </Grid>
                    </Grid>

      </form>
    </Box>
  );
};

export default CreateProduct;
