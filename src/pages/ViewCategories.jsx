import React, { useEffect, useState } from 'react';
import {
  Typography, Table, TableHead, TableRow, TableCell,
  TableBody, Paper, Avatar, Box, TableContainer,
  IconButton
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';


const ViewCategories = () => {
  const [categories, setCategories] = useState([]);
  const [serviceTypes, setServiceTypes] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    fetch(`${baseURL}/category`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(res => res.success && setCategories(res.data));

    fetch(`${baseURL}/service-type`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(res => {
        if (res.success) {
          const map = {};
          res.data.forEach(st => {
            map[st.id] = st.name;
          });
          setServiceTypes(map);
        }
        setLoading(false);
      });
  }, [baseURL]);

  const handleEdit = (id) => {
    navigate(`/category/edit/${id}`); // assumes route exists
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      fetch(`${baseURL}/category/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
        .then(res => res.json())
        .then(res => {
          if (res.success) {
            setCategories(prev => prev.filter(cat => cat.id !== id));
          } else {
            alert('Failed to delete category.');
          }
        });
    }
  };
  if (loading) return <Loader />;

  return (
    <Box
      sx={{
        width: '100%',
        height: '90%',
        m: 0,
        p: 0,
      }}
    >
      <Typography variant="h6" fontWeight="bold" mb={1}>
        Categories
      </Typography>

      <TableContainer component={Paper} sx={{ minWidth: 1200, maxHeight: '70vh', overflowY: 'auto' }}>
        <Table stickyHeader sx={{ minWidth: 1200 }}>
          <TableHead sx={{ backgroundColor: '#1976d2' }}>
            <TableRow>
              {['ID', 'Category Name', 'Service Name','Description', 'Image', 'Actions'].map((label) => (
                <TableCell
                  key={label}
                  sx={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor:'lightgray',
                    zIndex: 1,
                    color: 'black',
                    fontWeight: 'bold',
                  }}
                >
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {categories.map(cat => (
              <TableRow key={cat.id}>
                <TableCell>{cat.id}</TableCell>
                <TableCell>{cat.category_name}</TableCell>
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
            ))}
            {categories.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">No categories found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ViewCategories;
