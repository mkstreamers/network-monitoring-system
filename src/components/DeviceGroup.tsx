import React from 'react';
import { Paper, Typography, Grid, Box } from '@mui/material';
import { DeviceGroup as DeviceGroupType } from '../types/devices';
import DeviceCard from './DeviceCard';

interface DeviceGroupProps {
  group: DeviceGroupType;
}

const DeviceGroup: React.FC<DeviceGroupProps> = ({ group }) => {
  const onlineCount = group.devices.filter(d => d.status === 'online').length;
  const totalCount = group.devices.length;

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" component="h2">
          {group.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {onlineCount} / {totalCount} online
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {group.devices.map((device, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <DeviceCard device={device} />
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default DeviceGroup; 