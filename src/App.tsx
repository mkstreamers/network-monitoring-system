import React, { useState, useEffect } from 'react';
import {
  CssBaseline,
  ThemeProvider,
  createTheme,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import VideocamIcon from '@mui/icons-material/Videocam';
import RouterIcon from '@mui/icons-material/Router';
import StorageIcon from '@mui/icons-material/Storage';
import LanguageIcon from '@mui/icons-material/Language';
import SecurityIcon from '@mui/icons-material/Security';
import DeviceGroup from './components/DeviceGroup';
import { getDeviceGroups } from './utils/deviceUtils';
import { DeviceType } from './types/devices';

const drawerWidth = 240;

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#2196f3',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
});

const getIcon = (type: DeviceType) => {
  switch (type) {
    case 'cctv':
      return <VideocamIcon />;
    case 'network':
      return <RouterIcon />;
    case 'server':
      return <StorageIcon />;
    case 'isp':
      return <LanguageIcon />;
    case 'gate':
      return <SecurityIcon />;
    default:
      return <DashboardIcon />;
  }
};

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<DeviceType | 'all'>('all');
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const deviceGroups = getDeviceGroups();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          Categories
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        <ListItem button onClick={() => setSelectedType('all')}>
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="All Devices" />
        </ListItem>
        {deviceGroups.map((group) => (
          <ListItem
            button
            key={group.type}
            onClick={() => setSelectedType(group.type)}
          >
            <ListItemIcon>
              {getIcon(group.type)}
            </ListItemIcon>
            <ListItemText primary={group.title} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              Network Monitor Dashboard
            </Typography>
          </Toolbar>
        </AppBar>
        <Box
          component="nav"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        >
          {isMobile ? (
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              ModalProps={{
                keepMounted: true, // Better open performance on mobile.
              }}
              sx={{
                display: { xs: 'block', sm: 'none' },
                '& .MuiDrawer-paper': {
                  boxSizing: 'border-box',
                  width: drawerWidth,
                },
              }}
            >
              {drawer}
            </Drawer>
          ) : (
            <Drawer
              variant="permanent"
              sx={{
                display: { xs: 'none', sm: 'block' },
                '& .MuiDrawer-paper': {
                  boxSizing: 'border-box',
                  width: drawerWidth,
                },
              }}
              open
            >
              {drawer}
            </Drawer>
          )}
        </Box>
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            mt: 8,
          }}
        >
          <Container maxWidth="xl">
            {selectedType === 'all'
              ? deviceGroups.map((group, index) => (
                  <DeviceGroup key={index} group={group} />
                ))
              : deviceGroups
                  .filter((group) => group.type === selectedType)
                  .map((group, index) => (
                    <DeviceGroup key={index} group={group} />
                  ))}
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App; 