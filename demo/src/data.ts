export type SiteId = 'lagos' | 'ibadan1' | 'ibadan2' | 'okiiri' | 'crossriver'

export interface Site {
  id: SiteId
  name: string
  type: string
}

export const sites: Site[] = [
  { id: 'lagos', name: 'Lagos Processing Complex', type: 'Main Factory' },
  { id: 'okiiri', name: 'Okiiri Staging Yard', type: 'Off-Site Staging' },
  { id: 'ibadan1', name: 'Ibadan Depot 1', type: 'Storage Depot' },
  { id: 'ibadan2', name: 'Ibadan Depot 2', type: 'Storage Depot' },
  { id: 'crossriver', name: 'Cross River Plantations (5)', type: '2,000+ Ha Estates' },
]

// Module 1: VMS & Biometric Gate
export interface VisitorRecord {
  id: string
  bookingRef: string
  name: string
  company: string
  ninHash: string
  host: string
  zone: string
  slot: string
  type: 'First-Time (NIMC)' | 'Repeat (Local Cache)'
  matchScore: number
  clearanceTime: string
  status: 'CLEARED' | 'PENDING_HOST' | 'OVERSTAY' | 'CHECKED_OUT'
  lastCheckpoint: string
}

export const initialVisitors: VisitorRecord[] = [
  {
    id: 'V-101',
    bookingRef: 'VMS-8841',
    name: 'Adebayo Ogunleye',
    company: 'Apex Haulage Ltd',
    ninHash: 'sha256:9f84...2c1a',
    host: 'S. Balogun (Logistics)',
    zone: 'Loading Bay B',
    slot: '08:00 – 11:00',
    type: 'Repeat (Local Cache)',
    matchScore: 94.2,
    clearanceTime: '1.1s',
    status: 'CLEARED',
    lastCheckpoint: 'Main Gate → Bay B',
  },
  {
    id: 'V-102',
    bookingRef: 'VMS-8842',
    name: 'Ngozi Eze',
    company: 'GreenField Agro Export',
    ninHash: 'sha256:3b12...7e90',
    host: 'M. Danjuma (Export)',
    zone: 'Shea Pack House',
    slot: '09:00 – 12:00',
    type: 'First-Time (NIMC)',
    matchScore: 89.6,
    clearanceTime: '3.4s',
    status: 'CLEARED',
    lastCheckpoint: 'Main Gate → Pack House',
  },
  {
    id: 'V-103',
    bookingRef: 'VMS-8845',
    name: 'Kelechi Okafor',
    company: 'VoltTech Maintenance',
    ninHash: 'sha256:7d41...1a04',
    host: 'I. Garba (Engineering)',
    zone: 'Conveyor Line 2',
    slot: '07:00 – 10:00',
    type: 'Repeat (Local Cache)',
    matchScore: 91.8,
    clearanceTime: '1.4s',
    status: 'OVERSTAY',
    lastCheckpoint: 'Locker Checkpoint (42m over)',
  },
  {
    id: 'V-104',
    bookingRef: 'VMS-8849',
    name: 'Sadiq Abdullahi',
    company: 'Walk-in Supplier',
    ninHash: 'Pending NIMC',
    host: 'T. Adeyemi (Procurement)',
    zone: 'Procurement Office',
    slot: 'Walk-in Request',
    type: 'First-Time (NIMC)',
    matchScore: 0,
    clearanceTime: '—',
    status: 'PENDING_HOST',
    lastCheckpoint: 'Gate Kiosk 1',
  },
]

// Module 2: Guard Auditing, SITREP & Fence-Tripping
export interface GuardVendorAudit {
  vendor: string
  zone: string
  contracted: number
  verified: number
  variancePct: number
  monthlyOverbillNgn: number
}

export const guardAudits: GuardVendorAudit[] = [
  {
    vendor: 'ShieldWatch Security',
    zone: 'Lagos Main & Perimeter',
    contracted: 120,
    verified: 86,
    variancePct: -28.3,
    monthlyOverbillNgn: 4080000,
  },
  {
    vendor: 'IronGate Guards Ltd',
    zone: 'Okiiri & Ibadan Depots',
    contracted: 80,
    verified: 74,
    variancePct: -7.5,
    monthlyOverbillNgn: 720000,
  },
]

export interface DutyPost {
  id: string
  name: string
  guard: string
  lastCheck: string
  method: 'NFC + GPS' | 'Biometric'
  status: 'ACTIVE' | 'POST_UNATTENDED'
}

export const dutyPosts: DutyPost[] = [
  { id: 'DP-01', name: 'North Perimeter Tower', guard: 'Cpl. Musa K.', lastCheck: '3 min ago', method: 'NFC + GPS', status: 'ACTIVE' },
  { id: 'DP-02', name: 'Export Loading Fence', guard: 'Sgt. Sunday O.', lastCheck: '14 min ago', method: 'NFC + GPS', status: 'POST_UNATTENDED' },
  { id: 'DP-03', name: 'Main Gate Kiosk', guard: 'A. Lawal', lastCheck: '1 min ago', method: 'Biometric', status: 'ACTIVE' },
  { id: 'DP-04', name: 'Oil Tank Farm Gate', guard: 'E. Bassey', lastCheck: '5 min ago', method: 'NFC + GPS', status: 'ACTIVE' },
]

export interface DepartmentSitrep {
  id: string
  name: string
  productLine: string
  status: 'OPERATIONAL' | 'STOP_WORK'
  reason?: string
  eta?: string
}

export const initialSitreps: DepartmentSitrep[] = [
  { id: 'DEP-1', name: 'Oil Refining & Tank Bay', productLine: 'Cooking Oil / Palm Oil', status: 'OPERATIONAL' },
  { id: 'DEP-2', name: 'Conveyor Line 2 (Noodles & Cubes)', productLine: 'Noodles / Seasoning', status: 'OPERATIONAL' },
  { id: 'DEP-3', name: 'Silo & Grain Intake', productLine: 'Soya Beans / Grains', status: 'OPERATIONAL' },
  { id: 'DEP-4', name: 'Shea & PKC Export Pack House', productLine: 'Shea Butter / PKC', status: 'OPERATIONAL' },
]

export interface FenceSector {
  id: string
  label: string
  camera: string
  x: number
  y: number
}

export const fenceSectors: FenceSector[] = [
  { id: 'SEC-1', label: 'Sector 1 · North Wall', camera: 'PTZ-CAM-01', x: 18, y: 18 },
  { id: 'SEC-2', label: 'Sector 2 · Oil Tank Fence', camera: 'PTZ-CAM-04', x: 78, y: 20 },
  { id: 'SEC-3', label: 'Sector 3 · Export Canal', camera: 'PTZ-CAM-07', x: 82, y: 74 },
  { id: 'SEC-4', label: 'Sector 4 · Warehouse Back', camera: 'PTZ-CAM-09', x: 22, y: 76 },
]

// Module 3: Yard ATC & MD Operations Algorithm
export type SupplierTier = 'INTERNAL_DEPOT' | 'CONTRACT_SUPPLIER' | 'SPOT_SUPPLIER'
export type TrafficLight = 'GREEN' | 'AMBER' | 'RED'

export interface AtcTruck {
  id: string
  plate: string
  driver: string
  product: string
  tier: SupplierTier
  slotTime: string
  location: string
  light: TrafficLight
  etaMin: number
  delayed?: boolean
  promoted?: boolean
  consignmentId?: string
}

export const initialAtcQueue: AtcTruck[] = [
  {
    id: 'ATC-01',
    plate: 'LND-482-XA',
    driver: 'Chidi Okonkwo',
    product: 'Shea Butter (Export)',
    tier: 'INTERNAL_DEPOT',
    slotTime: '09:00',
    location: 'Gate Buffer Lane',
    light: 'GREEN',
    etaMin: 0,
    consignmentId: 'CON-209',
  },
  {
    id: 'ATC-02',
    plate: 'KJA-901-BZ',
    driver: 'Ibrahim Musa',
    product: 'Soya Beans',
    tier: 'SPOT_SUPPLIER',
    slotTime: '09:15',
    location: 'En Route (22m away)',
    light: 'AMBER',
    etaMin: 22,
  },
  {
    id: 'ATC-03',
    plate: 'APP-317-KL',
    driver: 'Tunde Adeyemi',
    product: 'Cooking Oil (Crude)',
    tier: 'CONTRACT_SUPPLIER',
    slotTime: '09:30',
    location: 'Okiiri Staging Yard (Checked In)',
    light: 'AMBER',
    etaMin: 0,
  },
  {
    id: 'ATC-04',
    plate: 'BDG-612-TT',
    driver: 'Emeka Nwosu',
    product: 'Palm Kernel Cake (PKC)',
    tier: 'INTERNAL_DEPOT',
    slotTime: '10:00',
    location: 'Okiiri Staging Yard (Checked In)',
    light: 'RED',
    etaMin: 0,
    consignmentId: 'CON-209',
  },
  {
    id: 'ATC-05',
    plate: 'EKY-204-MN',
    driver: 'Yusuf Bello',
    product: 'Noodles / Seasoning',
    tier: 'CONTRACT_SUPPLIER',
    slotTime: '10:30',
    location: 'Okiiri Staging Yard (Checked In)',
    light: 'RED',
    etaMin: 0,
  },
]

// Module 4: Tamper-Proof Automated Weighbridge IoT
export interface WeighReading {
  ticketNo: string
  plate: string
  product: string
  direction: 'INBOUND' | 'OUTBOUND'
  pass1Kg: number
  pass2Kg: number
  netKg: number
  waybillKg: number
  variancePct: number
  hmac: string
  cameraSnap: string
  syncState: 'CLOUD_SYNCED' | 'EDGE_SQLITE_QUEUED'
  flagged: boolean
  time: string
}

export const initialWeighReadings: WeighReading[] = [
  {
    ticketNo: 'WB-9041',
    plate: 'LND-482-XA',
    product: 'Shea Butter (Export)',
    direction: 'OUTBOUND',
    pass1Kg: 14200,
    pass2Kg: 32600,
    netKg: 18400,
    waybillKg: 18450,
    variancePct: -0.27,
    hmac: 'hmac:a8f2...91d0',
    cameraSnap: 'ANPR + Overhead OK',
    syncState: 'CLOUD_SYNCED',
    flagged: false,
    time: '08:14',
  },
  {
    ticketNo: 'WB-9042',
    plate: 'APP-317-KL',
    product: 'Cooking Oil (Crude)',
    direction: 'INBOUND',
    pass1Kg: 42800,
    pass2Kg: 15100,
    netKg: 27700,
    waybillKg: 28400,
    variancePct: -2.46,
    hmac: 'hmac:7c1e...4b22',
    cameraSnap: 'ANPR + Overhead OK',
    syncState: 'CLOUD_SYNCED',
    flagged: true,
    time: '08:42',
  },
  {
    ticketNo: 'WB-9043',
    plate: 'KJA-901-BZ',
    product: 'Soya Beans',
    direction: 'INBOUND',
    pass1Kg: 44100,
    pass2Kg: 14000,
    netKg: 30100,
    waybillKg: 30000,
    variancePct: 0.33,
    hmac: 'hmac:3d99...e104',
    cameraSnap: 'ANPR + Overhead OK',
    syncState: 'EDGE_SQLITE_QUEUED',
    flagged: false,
    time: '09:05',
  },
]
