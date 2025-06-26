import { Typography, Grid, Box } from '@mui/material';
import DashboardCard from '../components/DashboardCard';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CategoryIcon from '@mui/icons-material/Category';
import InventoryIcon from '@mui/icons-material/Inventory';
import DiscountIcon from '@mui/icons-material/LocalOffer';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import HotelIcon from '@mui/icons-material/Hotel';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: '100%',
        // p: 2,
        maxWidth: 1200,
        mx: 'auto', // center horizontally
      }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        gutterBottom
        sx={{ textAlign: { xs: 'center', md: 'left' } }}
      >
        Welcome to  Admin Dashboard
      </Typography>
      <Typography
        variant="body1"
        sx={{ mb: 3, textAlign: { xs: 'center', md: 'left' } }}
      >
        Select an option from the menu to get started.
      </Typography>

<Grid
  container
  spacing={2}
  justifyContent={{ xs: 'center', md: 'flex-start' }}
>        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            // title="Hospitality"
            onClick={() => navigate('/hospitality/create')}
            icon={<HotelIcon fontSize="inherit" />}
            sx={{ backgroundColor: '#E3F2FD', color: '#1976D2' }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            // title="Service"
            onClick={() => navigate('/service-type/create')}
            icon={<AddBusinessIcon fontSize="inherit" />}
            sx={{ backgroundColor: '#FCE4EC', color: '#D81B60' }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            // title="Category"
            onClick={() => navigate('/category/create')}
            icon={<CategoryIcon fontSize="inherit" />}
            sx={{ backgroundColor: '#FFF3E0', color: '#FB8C00' }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            // title="Product"
            onClick={() => navigate('/product/create')}
            icon={<InventoryIcon fontSize="inherit" />}
            sx={{ backgroundColor: '#E8F5E9', color: '#43A047' }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard
            // title="Coupons"
            onClick={() => navigate('/coupon/create')}
            icon={<DiscountIcon fontSize="inherit" />}
            sx={{ backgroundColor: '#F3E5F5', color: '#8E24AA' }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
