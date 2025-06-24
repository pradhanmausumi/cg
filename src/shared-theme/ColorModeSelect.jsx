import React from 'react';
import IconButton from '@mui/material/IconButton';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useTheme } from '@mui/material/styles';
import { useColorMode } from './AppTheme';

const ColorModeSelect = ({ sx }) => {
  const theme = useTheme();
  const colorMode = useColorMode();

  return (
    <IconButton
      sx={{ position: 'absolute', ...sx }}
      onClick={colorMode.toggleColorMode}
      color="inherit"
      aria-label="toggle color mode"
    >
      {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
    </IconButton>
  );
};

export default ColorModeSelect;