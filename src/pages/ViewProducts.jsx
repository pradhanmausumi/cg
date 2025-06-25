import React, { useEffect, useState } from 'react';
import {
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TableContainer,
  Paper,
  Box,
  Avatar,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const ViewProduct = () => {
  const [products, setProducts] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [hospitalityTypes, setHospitalityTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const baseURL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    Promise.all([
      fetch(`${baseURL}/product`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(res => res.json()),
      fetch(`${baseURL}/service-type`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(res => res.json()),
      fetch(`${baseURL}/category`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(res => res.json()),
      fetch(`${baseURL}/hospitality-types`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(res => res.json()),
    ]).then(([productRes, serviceRes, categoryRes, hospitalityRes]) => {
      if (productRes.success) setProducts(productRes.data);
      if (serviceRes.success) setServiceTypes(serviceRes.data);
      if (categoryRes.success) setCategories(categoryRes.data);
      if (hospitalityRes.success) setHospitalityTypes(hospitalityRes.data);
      setLoading(false);
    });
  }, [token, baseURL]);

  const getServiceTypeName = (id) =>
    serviceTypes.find((s) => s.id === id)?.name || '-';

  const getCategoryName = (id) =>
    categories.find((c) => c.id === id)?.category_name || '-';

  const getHospitalityTypeName = (id) =>
    hospitalityTypes.find((h) => h.id === id)?.name || '-';

  const handleEdit = (id) => navigate(`/product/edit/${id}`);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure to delete this product?')) {
      fetch(`${baseURL}/product/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.success) {
            setProducts((prev) => prev.filter((p) => p.id !== id));
          } else {
            alert('Delete failed');
          }
        });
    }
  };

  if (loading) return <Loader />;

  return (
    <Box sx={{ width: '100%', height: '90%', m: 0, p: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={1}>
        Products List
      </Typography>

      <TableContainer component={Paper} sx={{ minWidth: 1200, maxHeight: '70vh', overflowY: 'auto' }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {['ID', 'Product Name','Hospitality Type', 'Service Name', 'Category Name', 'Description', 'Image', 'Actions'].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    position: 'sticky',
                    top: 0,
                    backgroundColor: 'lightgray',
                    color: 'black',
                    fontWeight: 'bold',
                    zIndex: 1,
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {products.length > 0 ? (
              products.map((p,index) => (
                <TableRow key={p.id}>
                  <TableCell>{index+1}</TableCell>
                  <TableCell>{p.product_name}</TableCell>
                  <TableCell>{getHospitalityTypeName(p.hospitality_type_id)}</TableCell>
                  <TableCell>{getServiceTypeName(p.product_service_type_id)}</TableCell>
                  <TableCell>{getCategoryName(p.category_id)}</TableCell>
                  <TableCell>{p.description}</TableCell>
                  <TableCell>
                    {p.image ? (
                      <Avatar
                        src={p.image}
                        variant="rounded"
                        sx={{ width: 60, height: 60 }}
                      />
                    ) : (
                      'No image'
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(p.id)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(p.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ViewProduct;
