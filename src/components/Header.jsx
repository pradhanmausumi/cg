import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Menu, MenuItem, Avatar, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate, Link } from 'react-router-dom';

const Header = ({ onToggle, setToken }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    navigate('/profile');
    handleMenuClose();
  };

  const handleLogout = () => {
  localStorage.removeItem('token');
  setToken(null); // VERY IMPORTANT
  navigate('/login', { replace: true });
};


  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        width: '100%',
        backgroundColor: '#2ca4ec',
        //#0fb3fa
        boxShadow: 'none',
        borderBottom: 'none',
        height: 64,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={onToggle}
            sx={{
              mr: 2,
              backgroundColor: 'transparent',
              border: 'none',
              boxShadow: 'none',
            }}
          >
            <MenuIcon />
          </IconButton>

          <Link to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Box sx={{ fontWeight: 'bold', fontSize: 20, cursor: 'pointer' }}>
              Coupon Dashboard
            </Box>
          </Link>
        </Box>
        <IconButton onClick={handleMenuOpen} color="inherit">
          <Avatar src="https://cdn-icons-png.flaticon.com/512/147/147144.png" />
        </IconButton>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={handleProfile}>View Profile</MenuItem>
          <MenuItem onClick={handleLogout}>Logout</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;