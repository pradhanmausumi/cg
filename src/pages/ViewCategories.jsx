import React, { useEffect, useState } from 'react';
import {
  Typography, Table, TableHead, TableRow, TableCell,
  TableBody, Paper, Avatar, Box, TableContainer,
  IconButton, Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const ViewCategories = () => {
  const [categories, setCategories] = useState([]);
  const [serviceTypes, setServiceTypes] = useState({});
  const [hospitalityTypes, setHospitalityTypes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const baseURL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryRes, serviceRes, hospitalityRes] = await Promise.all([
          fetch(`${baseURL}/category`, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
          }),
          fetch(`${baseURL}/service-type`, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
          }),
          fetch(`${baseURL}/hospitality-types`, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
          }),
        ]);

        if (!categoryRes.ok || !serviceRes.ok || !hospitalityRes.ok) {
          throw new Error('One or more fetch requests failed.');
        }

        const [categoryData, serviceData, hospitalityData] = await Promise.all([
          categoryRes.json(),
          serviceRes.json(),
          hospitalityRes.json()
        ]);

        if (categoryData.success) setCategories(categoryData.data);

        if (serviceData.success) {
          const serviceMap = {};
          serviceData.data.forEach(st => {
            serviceMap[st.id] = st.name;
          });
          setServiceTypes(serviceMap);
        }

        if (hospitalityData.success) {
          const hospMap = {};
          hospitalityData.data.forEach(ht => {
            hospMap[ht.id] = ht.name;
          });
          setHospitalityTypes(hospMap);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to load category or service/hospitality data.');
        setLoading(false);
      }
    };

    fetchData();
  }, [baseURL, token]);

  const handleEdit = (id) => {
    navigate(`/category/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      fetch(`${baseURL}/category/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(res => {
          if (res.success) {
            setCategories(prev => prev.filter(cat => cat.id !== id));
          } else {
            alert('Failed to delete category.');
          }
        })
        .catch(() => alert('Error while deleting.'));
    }
  };

  if (loading) return <Loader />;

  return (
    <Box sx={{ width: '100%', height: '70%', p: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={1}>
        Category List
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TableContainer component={Paper} sx={{ minWidth: 1200, maxHeight: '70vh', overflowY: 'auto' }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {['ID', 'Category Name', 'Hospitality Type','Service Name', 'Description', 'Image', 'Actions'].map((label) => (
                <TableCell
                  key={label}
                  sx={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'lightgray',
                    fontWeight: 'bold'
                  }}
                >
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {categories.length > 0 ? (
              categories.map((cat,index) => (
                <TableRow key={cat.id}>
                  <TableCell>{index+1}</TableCell>
                  <TableCell>{cat.category_name}</TableCell>
                  <TableCell>{hospitalityTypes[cat.hospitality_type_id] || '—'}</TableCell>
                  <TableCell>{serviceTypes[cat.product_service_type_id] || '—'}</TableCell>
                  <TableCell>{cat.description}</TableCell>
                  <TableCell>
                    {cat.image ? (
                      <Avatar
                        src={cat.image}
                        variant="rounded"
                        sx={{ width: 60, height: 60 }}
                      />
                    ) : (
                      'No image'
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(cat.id)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(cat.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No categories found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ViewCategories;
