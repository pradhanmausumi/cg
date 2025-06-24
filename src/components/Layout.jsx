import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import Sidebar, { DRAWER_WIDTH } from './Sidebar';
import Header from './Header';
import Footer from './Footer';


const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  const mainMarginLeft = !isMobile && sidebarOpen ? `${DRAWER_WIDTH}px` : 0;

   return (
    <>
      <Header onToggle={handleToggleSidebar} />
      <Box sx={{ display: 'flex' }}>
        <Sidebar
          isMobile={isMobile}
          open={sidebarOpen}
          onClose={handleToggleSidebar}
          variant={isMobile ? 'temporary' : 'persistent'}
        />
        <Box
          sx={{
            flexGrow: 1,
            minHeight: '90vh',
            ml: mainMarginLeft,
            display: 'flex',
            flexDirection: 'column',
            pt: '64px',
            background: '#fff',
          }}
          // Only close sidebar on mobile when clicking outside
          onClick={() => {
            if (isMobile && sidebarOpen) handleToggleSidebar();
          }}
        >
          <Box sx={{ flexGrow: 1, p: 1 }}>
            <Outlet />
          </Box>
          <Footer />
        </Box>
      </Box>
    </>
  );
};

export default Layout;