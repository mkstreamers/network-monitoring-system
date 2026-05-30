import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Device } from '../types/devices';
import VideocamIcon from '@mui/icons-material/Videocam';
import RouterIcon from '@mui/icons-material/Router';
import StorageIcon from '@mui/icons-material/Storage';
import LanguageIcon from '@mui/icons-material/Language';
import SecurityIcon from '@mui/icons-material/Security';

interface DeviceCardProps {
  device: Device;
}

const getStatusColor = (status: Device['status']) => {
  switch (status) {
    case 'online':
      return '#4caf50';
    case 'warning':
      return '#ff9800';
    case 'offline':
      return '#f44336';
    default:
      return '#757575';
  }
};

const getDeviceIcon = (type: Device['type']) => {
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
      return <RouterIcon />;
  }
};

const DeviceCard: React.FC<DeviceCardProps> = ({ device }) => {
  return (
    <Card 
      sx={{ 
        minWidth: 275,
        position: 'relative',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-2px)',
          transition: 'all 0.2s ease-in-out'
        }
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" mb={1}>
          <Box color={getStatusColor(device.status)} mr={1}>
            {getDeviceIcon(device.type)}
          </Box>
          <Typography variant="h6" component="div">
            {device.name}
          </Typography>
        </Box>
        <Typography color="text.secondary" gutterBottom>
          IP: {device.ip}
        </Typography>
        <Chip
          label={device.status.toUpperCase()}
          size="small"
          sx={{
            backgroundColor: getStatusColor(device.status),
            color: 'white',
            mt: 1
          }}
        />
      </CardContent>
    </Card>
  );
};

export default DeviceCard; 