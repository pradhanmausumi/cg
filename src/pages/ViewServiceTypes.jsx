import React, { useEffect, useState } from 'react';
import {
  Typography, Table, TableHead, TableRow, TableCell,
  TableBody, Paper, IconButton, Box, TableContainer
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const ViewServiceTypes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    fetch(`${baseURL}/service-type`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(res => {
        if (res.success) setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [baseURL]);

  const handleEdit = (id) => {
    navigate(`/service-type/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this service type?')) {
      fetch(`${baseURL}/service-type/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
        .then(res => res.json())
        .then(res => {
          if (res.success) {
            setData(prev => prev.filter(item => item.id !== id));
          } else {
            alert('Failed to delete service type.');
          }
        });
    }
  };

  return (
    <Box sx={{ width: '100%', height: '90%', m: 0, p: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={1}>
        Service List
      </Typography>

      {loading ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} sx={{ minWidth: 1200, maxHeight: '70vh', overflowY: 'auto' }}>
          <Table stickyHeader sx={{ minWidth: 1200 }}>
            <TableHead>
              <TableRow>
                {['ID', 'Service Name',  'Hospitality Type','Description', 'Actions'].map((label) => (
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
              {data.length > 0 ? (
                data.map((service,index) => (
                  <TableRow key={service.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{service.name}</TableCell>
                    <TableCell>
                      {service.hospitality_type?.name || 'N/A'}
                    </TableCell>
                    <TableCell>{service.description}</TableCell>
                    
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleEdit(service.id)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(service.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No service types found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default ViewServiceTypes;
