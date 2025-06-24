import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        // backgroundColor: '#f0f4f8',
        textAlign: 'center',
        // py: 1,
        // mt: 'auto',
        // borderTop: '1px solid #ccc',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Kytics Technologies. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
