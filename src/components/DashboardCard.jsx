import React from 'react';
import { Card, Typography, Box } from '@mui/material';

const DashboardCard = ({ title, onClick, icon,sx }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        p: 5,
        cursor: 'pointer',
        textAlign: 'center',
        boxShadow: 4,
        borderRadius: 3,
        transition: '0.3s',
        '&:hover': {
          transform: 'scale(1.05)',
          boxShadow: 6,
          ...sx
        },
      }}
    >
      <Box sx={{ fontSize: 40, mb: 2 }}>{icon}</Box>
      <Typography variant="h6">{title}</Typography>
    </Card>
  );
};

export default DashboardCard;
