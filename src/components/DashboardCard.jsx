import React from 'react';
import { Card, Typography, Box } from '@mui/material';

const DashboardCard = ({ title, onClick, icon }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        p: 3,
        cursor: 'pointer',
        textAlign: 'center',
        boxShadow: 3,
        borderRadius: 2,
        transition: '0.3s',
        '&:hover': {
          transform: 'scale(1.05)',
          boxShadow: 6,
        },
      }}
    >
      <Box sx={{ fontSize: 40, mb: 1 }}>{icon}</Box>
      <Typography variant="h6">{title}</Typography>
    </Card>
  );
};

export default DashboardCard;
