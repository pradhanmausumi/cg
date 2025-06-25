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
import {useNavigate } from 'react-router-dom';


const CreateProduct = () => {
  const [formData, setFormData] = useState({
    product_name: '',
    hospitality_type_id: '',
    product_service_type_id: '',
    category_id: '',
    description: '',
    image: null,
  });

  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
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

    // Fetch hospitality types
    fetch(`${baseURL}/hospitality-types`, { headers })
      .then(res => res.json())
      .then(json => {
        if (json.success) setHospitalityTypes(json.data);
      });

    // Fetch categories
    fetch(`${baseURL}/category`, { headers })
      .then(res => res.json())
      .then(json => {
        if (json.success) setAllCategories(json.data);
      });
  }, [token, baseURL]);

  // Fetch service types when hospitality type changes
  useEffect(() => {
    if (!formData.hospitality_type_id) {
      setServiceTypes([]);
      return;
    }

    const fetchServiceTypes = async () => {
      try {
        const res = await fetch(
          `${baseURL}/service-type?hospitality_type_id=${formData.hospitality_type_id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: 'application/json',
            },
          }
        );
        const json = await res.json();
        if (json.success) setServiceTypes(json.data);
      } catch {
        setError('Failed to load service types');
      }
    };

    fetchServiceTypes();
  }, [formData.hospitality_type_id, baseURL, token]);

  // Filter categories when service type changes
  useEffect(() => {
    if (!formData.product_service_type_id) {
      setFilteredCategories([]);
      return;
    }

    const filtered = allCategories.filter(
      cat => cat.product_service_type_id == formData.product_service_type_id
    );
    setFilteredCategories(filtered);
  }, [formData.product_service_type_id, allCategories]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'image' && files[0]) {
      setFormData(prev => ({ ...prev, image: files[0] }));
      setPreviewImage(URL.createObjectURL(files[0]));
      return;
    }

    setFormData(prev => ({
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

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
        setSuccess('Created successfully!');
        setTimeout(() => navigate('/product/view'), 1000);
        setFormData({
          product_name: '',
          hospitality_type_id: '',
          product_service_type_id: '',
          category_id: '',
          description: '',
          image: null,
        });
        setFilteredCategories([]);
        setPreviewImage(null);
      } else {
        setError(result.message || 'Failed to create product.');
      }
    } catch {
      setError('Something went wrong.');
    }
  };

  return (
    <Box sx={{ width: '80%', height:'60%', p: 1 }}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Create Product
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <Grid container spacing={1.8}>
          <Grid size={12}>
            <TextField
              fullWidth
              label="Product Name"
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              required
            />
          </Grid>

          <Grid size={12}>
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

          <Grid size={12}>
            <TextField
              select
              fullWidth
              label="Service Type"
              name="product_service_type_id"
              value={formData.product_service_type_id}
              onChange={handleChange}
              required
              disabled={!formData.hospitality_type_id}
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
              disabled={!formData.product_service_type_id}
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
              rows={1}
            />
          </Grid>

          <Grid size={12}>
            <input type="file" name="image" accept="image/*" onChange={handleChange} />
          </Grid>

          {previewImage && (
            <Grid size={12}>
              <img
                src={previewImage}
                alt="Preview"
                style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: 4,
                  marginTop: -4, }}
              />
            </Grid>
          )}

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

export default CreateProduct;
