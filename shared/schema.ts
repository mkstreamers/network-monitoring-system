export interface NetworkNode {
  id: string;
  type: 'device' | 'switch' | 'server' | 'firewall';
  position: { x: number; y: number };
  data: {
    label: string;
    ipAddress: string;
    status?: 'online' | 'offline' | 'warning';
  };
}

export interface NetworkConnection {
  id: string;
  source: string;
  target: string;
  type: 'default' | 'custom';
  data?: {
    bandwidth?: string;
    status?: 'active' | 'inactive';
  };
}

export interface DiagramData {
  nodes: NetworkNode[];
  edges: NetworkConnection[];
  name: string;
  lastModified: string;
}

export type DeviceStatus = {
  deviceId: string;
  status: 'online' | 'offline' | 'warning';
  lastChecked: string;
  responseTime?: number;
}; 