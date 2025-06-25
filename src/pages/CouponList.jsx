import React, { useEffect, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from '@mui/material';
import axios from 'axios';
import Loader from '../components/Loader';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

const CouponList = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios
      .get(`${baseURL}/coupon`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setCoupons(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching coupons:', err);
        setLoading(false);
      });
  }, [baseURL]);

  const handleEdit = (id) => {
    navigate(`/coupon/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure to delete this coupon?')) {
      const token = localStorage.getItem('token');
      axios
        .delete(`${baseURL}/coupon/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          setCoupons((prev) => prev.filter((coupon) => coupon.id !== id));
        })
        .catch((err) => {
          console.error('Delete error:', err);
          alert('Failed to delete coupon');
        });
    }
  };

  if (loading) return <Loader />;

  return (
    <Box sx={{ width: '100%', height: '90%', m: 0, p: 0 }}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Coupon List
      </Typography>

      <TableContainer component={Paper} sx={{ minWidth: 1200, maxHeight: '70vh', overflowY: 'auto' }}>
        <Table stickyHeader sx={{ minWidth: 1200 }}>
          <TableHead sx={{ backgroundColor: '#1976d2' }}>
            <TableRow>
              {[
                'ID',
                'Coupon Code',
                'Hospitality Type',
                'Service Name',
                'Category Name',
                'Product Name',
                'Vendor',
                'Status',
                'Expiry Date',
                'Actions',
              ].map((label) => (
                <TableCell
                  key={label}
                  sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    backgroundColor: 'lightgray',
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
            {coupons.map((coupon, index) => (
              <TableRow key={coupon.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{coupon.coupon_code}</TableCell>
                <TableCell>{coupon.hospitality_type_name || 'N/A'}</TableCell>
                <TableCell>{coupon.service_name || 'N/A'}</TableCell>
                <TableCell>{coupon.category_name || 'N/A'}</TableCell>
                <TableCell>{coupon.product_name || 'N/A'}</TableCell>
                <TableCell>{coupon.vendor_name || 'N/A'}</TableCell>
                <TableCell>
                  {coupon.config?.status === 'active' ? 'Active' : 'Inactive'}
                </TableCell>
                <TableCell>{coupon.config?.expiry_date?.split(' ')[0]}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(coupon.id)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(coupon.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {coupons.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No coupons found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default CouponList;
