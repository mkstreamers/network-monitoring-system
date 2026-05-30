import { Device, DeviceGroup, DeviceType } from '../types/devices';

const DEVICES = {
    // CCTVs
    "MINES_CCTV": "10.36.129.8",
    "W.GATE_CCTV": "10.36.129.52",
    "WORKSHOP_CCTV": "10.36.135.12",
    "COLONY_CCTV": "10.36.129.53",
    "OFFICE_CCTV": "10.36.130.55",
    "W.GATE_IN_CCTV": "10.36.129.55",
    "W.GATE_OUT_CCTV": "10.36.129.56",
    "COLONY_A_BLOCK_CCTV": "10.36.129.16",
    "NEW_CLUB_CCTV": "10.36.130.8",
    "COLONY_STUDY_CENTER_CCTV": "10.36.129.18",
    "COLONY_D_BLOCK_CCTV": "10.36.129.17",
    "COLONY_F_BLOCK_CCTV": "10.36.129.23",
    "NVR": "10.36.129.7",
    "COLONY_GATE_OUT_CCTV": "10.36.130.13",
    "COLONY_GATE_IN_CCTV": "10.36.130.23",
    "GT_HOSTEL": "10.36.129.35",
    "MEDICAL_CCTV": "10.36.129.13",
    "CLUB_GUEST_HOUSE": "10.36.130.16",
    "COLONY_E_BLOCK_CCTV": "10.36.129.31",
    "HELIPAD_CCTV": "10.36.129.49",

    // ISP Monitoring
    "VODAPHONE_OURSIDE": "122.15.64.180",
    "VODAPHONE_NEXTHOPE": "122.15.64.177",
    "BSNL_OURSIDE": "117.239.118.132",
    "BSNL_NEXTHOPE": "117.239.118.130",
    "SPIDERNET_OURSIDE": "103.14.58.14",
    "SPIDERNET_NEXTHOPE": "103.14.58.13",

    // Core Switches and Networking Equipment
    "CORE_SW": "10.36.134.1",
    "OFFICE_SW": "10.36.134.8",
    "ELECTRICAL_CSP": "10.36.134.10",
    "MEDICAL_SW": "10.36.134.13",
    "WEBBRIDZE_SW": "10.36.134.14",
    "WEBBRIDZE_SECURITYSW": "10.36.134.15",
    "HEMM_SW": "10.36.134.17",
    "OFFICESW2": "10.36.134.16",
    "CLUB_SW": "10.36.134.18",

    // Servers and Firewalls
    "SERVER_1": "10.36.129.4",
    "SERVER_2": "10.36.129.6",
    "FIREWALL": "10.36.132.9",

    // Gate Network
    "W.GATE_BUMBARIAR_IN": "10.36.129.44",
    "W.GATE_BUMBARIAR_OUT": "10.36.129.45"
};

const getDeviceType = (name: string): DeviceType => {
    if (name.includes('CCTV') || name === 'NVR') return 'cctv';
    if (name.includes('SW') || name.includes('CSP')) return 'network';
    if (name.includes('SERVER') || name.includes('FIREWALL')) return 'server';
    if (name.includes('VODAPHONE') || name.includes('BSNL') || name.includes('SPIDERNET')) return 'isp';
    if (name.includes('GATE')) return 'gate';
    return 'network';
};

const formatDeviceName = (name: string): string => {
    return name
        .replace(/_/g, ' ')
        .replace(/\./g, ' ')
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

export const getDeviceGroups = (): DeviceGroup[] => {
    const devices = Object.entries(DEVICES).map(([name, ip]) => ({
        name: formatDeviceName(name),
        ip,
        status: Math.random() > 0.8 ? 'offline' : Math.random() > 0.7 ? 'warning' : 'online',
        type: getDeviceType(name)
    }));

    const groups: DeviceGroup[] = [
        { title: 'CCTV Cameras', type: 'cctv', devices: [] },
        { title: 'Network Equipment', type: 'network', devices: [] },
        { title: 'ISP Links', type: 'isp', devices: [] },
        { title: 'Servers', type: 'server', devices: [] },
        { title: 'Gates', type: 'gate', devices: [] }
    ];

    devices.forEach(device => {
        const group = groups.find(g => g.type === device.type);
        if (group) {
            group.devices.push(device);
        }
    });

    return groups;
}; 