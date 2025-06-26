import React from 'react';
import { Card, Typography, Box } from '@mui/material';

const DashboardCard = ({ title, icon, onClick, sx }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        p: 4,
        cursor: 'pointer',
        textAlign: 'center',
        borderRadius: 4,
        boxShadow: 3,
        transition: '0.3s',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-5px)',
        },
        ...sx,
      }}
    >
      <Box
        sx={{
          width: 90,
          height: 90,
          mx: 'auto',
          // mb: 2,
          borderRadius: '50%',
          backgroundColor: 'white',
          color: 'inherit',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 40,
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6" fontWeight={600}>
        {title}
      </Typography>
    </Card>
  );
};

export default DashboardCard;
