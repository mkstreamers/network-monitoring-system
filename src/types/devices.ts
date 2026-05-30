export interface Device {
  name: string;
  ip: string;
  status: 'online' | 'offline' | 'warning';
  type: DeviceType;
}

export type DeviceType = 'cctv' | 'network' | 'isp' | 'server' | 'gate';

export interface DeviceGroup {
  title: string;
  type: DeviceType;
  devices: Device[];
} 