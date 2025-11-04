import React, { useState } from 'react';
import {
  Drawer, List, ListItemButton, ListItemIcon, ListItemText, Collapse, Box
} from '@mui/material';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import CategoryIcon from '@mui/icons-material/Category';
import InventoryIcon from '@mui/icons-material/Inventory';
import DiscountIcon from '@mui/icons-material/LocalOffer';
import AddIcon from '@mui/icons-material/Add';
import ListIcon from '@mui/icons-material/List';
import HotelIcon from '@mui/icons-material/Hotel';
import CampaignIcon from '@mui/icons-material/Campaign';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useNavigate } from 'react-router-dom';

export const DRAWER_WIDTH = 240;

const menuData = [
{
  key: 'hospitality',
  displayText: 'Hospitality',
  icon: 'HotelIcon',
  children: [
    { displayText: 'Create', routePath: '/hospitality/create', icon: 'AddIcon' },
    { displayText: 'View All', routePath: '/hospitality-types/view', icon: 'ListIcon' }
  ]
},


  {
    key: 'service',
    displayText: ' Service',
    icon: 'AddBusinessIcon',
    children: [
      { displayText: 'Create', routePath: '/service-type/create', icon: 'AddIcon' },
      { displayText: 'View All', routePath: '/service-types/view', icon: 'ListIcon' }
    ]
  },
  {
    key: 'category',
    displayText: 'Category',
    icon: 'CategoryIcon',
    children: [
      { displayText: 'Create', routePath: '/category/create', icon: 'AddIcon' },
      { displayText: 'View All', routePath: '/categories', icon: 'ListIcon' }
    ]
  },
  {
    key: 'product',
    displayText: 'Product',
    icon: 'InventoryIcon',
    children: [
      { displayText: 'Create', routePath: '/product/create', icon: 'AddIcon' },
      { displayText: 'View All', routePath: '/product/view', icon: 'ListIcon' }
    ]
  },
  {
    key: 'coupon',
    displayText: 'Coupon',
    icon: 'DiscountIcon',
    children: [
      { displayText: 'Create', routePath: '/coupon/create', icon: 'AddIcon' },
      { displayText: 'View All', routePath: '/coupons', icon: 'ListIcon' }
    ]
  },
 {
  key: 'advertisement',
  displayText: 'Advertisement',
  icon: 'CampaignIcon',   // ✅ Using new icon
  children: [
    { displayText: 'Create', routePath: '/advertisement/create', icon: 'AddIcon' },
    { displayText: 'View All', routePath: '/advertisements/view', icon: 'ListIcon' }
  ]
}

];

const iconMap = {
  AddBusinessIcon: <AddBusinessIcon />,
  CategoryIcon: <CategoryIcon />,
  InventoryIcon: <InventoryIcon />,
  DiscountIcon: <DiscountIcon />,
  AddIcon: <AddIcon />,
  ListIcon: <ListIcon />,
  HotelIcon: <HotelIcon /> ,
  CampaignIcon: <CampaignIcon /> 
};

const Sidebar = ({ open, onClose, variant = 'persistent', isMobile }) => {
  const navigate = useNavigate();
  const [openSection, setOpenSection] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(prev => (prev === section ? null : section));
  };

  const onMenuClick = (route) => {
    setSelectedRoute(route);
    isMobile && onClose();
    navigate(route);
  };

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          backgroundColor: '#f0f4f8',
          borderRight: '1px solid #ccc',
          boxShadow: 'none',
          color: 'black',
          marginTop: '56px',
          zIndex: (theme) => theme.zIndex.appBar - 1,
        },
      }}
    >
      <Box sx={{ p: 3, paddingRight: 3 }}>
        <List>
          {menuData.map((menu) => (
            <React.Fragment key={menu.key}>
              <ListItemButton onClick={() => toggleSection(menu.key)}>
                <ListItemIcon>{iconMap[menu.icon]}</ListItemIcon>
                <ListItemText primary={menu.displayText} />
                <ChevronRightIcon
                  sx={{
                    ml: 1,
                    transition: 'transform 0.2s ease-in-out',
                    transform: openSection === menu.key ? 'rotate(90deg)' : 'rotate(0deg)'
                  }}
                />
              </ListItemButton>
              <Collapse in={openSection === menu.key} timeout="auto" unmountOnExit>
                <List sx={{ pl: 4 }}>
                  {menu.children.map((child) => (
                    <ListItemButton
                      key={child.routePath}
                      selected={selectedRoute === child.routePath}
                      onClick={() => onMenuClick(child.routePath)}
                      sx={{ ml: 1 }}
                    >
                      <ListItemIcon>{iconMap[child.icon]}</ListItemIcon>
                      <ListItemText primary={child.displayText} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </React.Fragment>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};
export default Sidebar;