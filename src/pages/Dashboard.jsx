import React from 'react';
import { Typography, Grid, Box } from '@mui/material';
import DashboardCard from '../components/DashboardCard';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CategoryIcon from '@mui/icons-material/Category';
import InventoryIcon from '@mui/icons-material/Inventory';
import DiscountIcon from '@mui/icons-material/LocalOffer';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
      <Box sx={{p: 3}} >
      <Typography variant="h4" gutterBottom>
        Welcome to the Admin Dashboard
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Select an option from the menu to get started.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            title="Create Hospitality"
            onClick={() => navigate('/hospitality/create')}
            icon={<AddBoxIcon fontSize="inherit" />}
          />
        </Grid>
         <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            title="Create Service"
            onClick={() => navigate('/service-type/create')}
            icon={<AddBoxIcon fontSize="inherit" />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            title="Create Category"
            onClick={() => navigate('/category/create')}
            icon={<CategoryIcon fontSize="inherit" />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            title="Create Product"
            onClick={() => navigate('/product/create')}
            icon={<InventoryIcon fontSize="inherit" />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            title="Create Coupons"
            onClick={() => navigate('/coupon/create')}
            icon={<DiscountIcon fontSize="inherit" />}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
