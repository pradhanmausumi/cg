import React, { useEffect, useState } from 'react';
import {
    Typography, Table, TableHead, TableRow, TableCell,
    TableBody, Paper, IconButton, Box, TableContainer, Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const ViewHospitalityTypes = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const baseURL = import.meta.env.VITE_API_URL;


    useEffect(() => {
        fetch(`${baseURL}/hospitality-types`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    setData(res.data);
                } else {
                    setError('Failed to fetch data');
                }
                setLoading(false);
            })
            .catch(() => {
                setError('Error fetching data');
                setLoading(false);
            });
    }, [token, baseURL]);

    const handleEdit = (id) => {
        navigate(`/hospitality-types/edit/${id}`);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this hospitality type?')) {
            fetch(`${baseURL}/hospitality-types/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then(res => res.json())
                .then(res => {
                    if (res.success) {
                        setData(prev => prev.filter(item => item.id !== id));
                    } else {
                        alert(res.message || 'Failed to delete');
                    }
                });
        }
    };

    return (
        <Box sx={{ width: '100%', height: '90%', m: 0, p: 0 }}>
            <Typography variant="h6" fontWeight="bold" mb={1}>
                Hospitality List
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}
            {loading ? (
                <Loader />
            ) : (
                <TableContainer component={Paper} sx={{ minWidth: 1200, maxHeight: '70vh', overflowY: 'auto' }}>
                    <Table stickyHeader>
                        <TableHead>
                            <TableRow>
                                {['ID', 'Name', 'Description', 'Actions'].map(label => (
                                    <TableCell key={label} sx={{ fontWeight: 'bold', backgroundColor: 'lightgray' }}>
                                        {label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.length > 0 ? (
                                data.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell>{item.description}</TableCell>
                                        <TableCell>
                                            <IconButton color="primary" onClick={() => handleEdit(item.id)}>
                                                <EditIcon />
                                            </IconButton>
                                            <IconButton color="error" onClick={() => handleDelete(item.id)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} align="center">No hospitality types found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default ViewHospitalityTypes;
