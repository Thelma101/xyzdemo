export type Severity = 'critical' | 'high' | 'medium'
export type TripStatus = 'loading' | 'in_transit' | 'delivered' | 'held'

export interface Alert {
  id: string
  severity: Severity
  title: string
  detail: string
  tripId: string
  ago: string
}

export interface TripEvent {
  id: string
  at: string
  label: string
  detail: string
  kind: 'ok' | 'warn' | 'bad' | 'info'
}

export interface Trip {
  id: string
  product: string
  productKind: 'oil' | 'aggregate' | 'bagged'
  vehicle: string
  driver: string
  fleet: 'owned' | 'contractor'
  origin: string
  destination: string
  status: TripStatus
  netKg: number
  sealNo: string
  varianceKg?: number
  progress: number
  events: TripEvent[]
  trail: { x: number; y: number }[]
}

export interface StockRow {
  product: string
  opening: number
  produced: number
  loaded: number
  closing: number
  unit: string
  variancePct: number
}

export const alerts: Alert[] = [
  {
    id: 'A-1042',
    severity: 'critical',
    title: 'Seal broken off-route',
    detail: 'Tanker XYZ-T-18 · seal #SL-88421 opened 14 km from approved corridor',
    tripId: 'TRP-2408',
    ago: '6 min ago',
  },
  {
    id: 'A-1041',
    severity: 'high',
    title: 'Oil stock gap — Shift A',
    detail: 'Book vs tank dip: −1,840 L (over 0.8% tolerance)',
    tripId: 'STOCK-OIL',
    ago: '22 min ago',
  },
  {
    id: 'A-1039',
    severity: 'high',
    title: 'GPS dark',
    detail: 'Contractor truck ABC-492 · no ping for 47 minutes',
    tripId: 'TRP-2405',
    ago: '41 min ago',
  },
  {
    id: 'A-1037',
    severity: 'medium',
    title: 'Long unauthorized stop',
    detail: 'Flatbed XYZ-F-07 idle 38 min near perimeter road',
    tripId: 'TRP-2403',
    ago: '1 hr ago',
  },
]

export const trips: Trip[] = [
  {
    id: 'TRP-2408',
    product: 'Diesel (AGO)',
    productKind: 'oil',
    vehicle: 'XYZ-T-18',
    driver: 'Chidi Okonkwo',
    fleet: 'owned',
    origin: 'Port tank farm',
    destination: 'Ikeja Depot B',
    status: 'held',
    netKg: 28400,
    sealNo: 'SL-88421',
    varianceKg: undefined,
    progress: 62,
    trail: [
      { x: 12, y: 78 },
      { x: 22, y: 70 },
      { x: 34, y: 62 },
      { x: 48, y: 55 },
      { x: 58, y: 48 },
      { x: 64, y: 36 },
    ],
    events: [
      { id: 'e1', at: '06:12', label: 'Weigh dispatch', detail: 'Net 28,400 kg · ticket WB-5521 · bridge capture', kind: 'ok' },
      { id: 'e2', at: '06:18', label: 'Seal applied', detail: 'SL-88421 · dual sign-off · photo stored', kind: 'ok' },
      { id: 'e3', at: '06:24', label: 'Gate exit', detail: 'Port west gate · officer Uche', kind: 'ok' },
      { id: 'e4', at: '07:51', label: 'Route deviation', detail: 'Left approved corridor near Mile 12 spur', kind: 'warn' },
      { id: 'e5', at: '08:04', label: 'Seal broken', detail: 'Tamper alert · 6.4°N, 3.3°E · CRITICAL hold', kind: 'bad' },
    ],
  },
  {
    id: 'TRP-2407',
    product: 'Portland cement (bags)',
    productKind: 'bagged',
    vehicle: 'ABC-771',
    driver: 'Ibrahim Musa',
    fleet: 'contractor',
    origin: 'Plant warehouse 2',
    destination: 'Abeokuta Site 4',
    status: 'in_transit',
    netKg: 31200,
    sealNo: 'SL-88419',
    progress: 44,
    trail: [
      { x: 14, y: 72 },
      { x: 28, y: 68 },
      { x: 40, y: 60 },
      { x: 52, y: 58 },
    ],
    events: [
      { id: 'e1', at: '07:02', label: 'Weigh dispatch', detail: 'Net 31,200 kg · ticket WB-5518', kind: 'ok' },
      { id: 'e2', at: '07:09', label: 'Seal applied', detail: 'SL-88419 · curtain + rear', kind: 'ok' },
      { id: 'e3', at: '07:15', label: 'Gate exit', detail: 'Plant north gate', kind: 'ok' },
      { id: 'e4', at: '08:20', label: 'In transit', detail: 'On corridor · ETA 10:05', kind: 'info' },
    ],
  },
  {
    id: 'TRP-2406',
    product: 'Crushed granite',
    productKind: 'aggregate',
    vehicle: 'XYZ-F-12',
    driver: 'Tunde Adeyemi',
    fleet: 'owned',
    origin: 'Quay stockpile',
    destination: 'Lekki Batch Plant',
    status: 'delivered',
    netKg: 29850,
    sealNo: 'SL-88411',
    varianceKg: 120,
    progress: 100,
    trail: [
      { x: 10, y: 75 },
      { x: 30, y: 65 },
      { x: 55, y: 50 },
      { x: 78, y: 42 },
      { x: 88, y: 38 },
    ],
    events: [
      { id: 'e1', at: '05:40', label: 'Weigh dispatch', detail: 'Net 29,850 kg', kind: 'ok' },
      { id: 'e2', at: '05:48', label: 'Seal applied', detail: 'SL-88411', kind: 'ok' },
      { id: 'e3', at: '07:55', label: 'POD confirmed', detail: 'OTP verified · geo inside customer fence · photo ×3', kind: 'ok' },
      { id: 'e4', at: '08:01', label: 'Trip closed', detail: 'Variance +120 kg within tolerance', kind: 'ok' },
    ],
  },
  {
    id: 'TRP-2405',
    product: 'LPFO',
    productKind: 'oil',
    vehicle: 'ABC-492',
    driver: 'Emeka Nwosu',
    fleet: 'contractor',
    origin: 'Port tank farm',
    destination: 'Onitsha Hub',
    status: 'in_transit',
    netKg: 26100,
    sealNo: 'SL-88408',
    progress: 38,
    trail: [
      { x: 18, y: 70 },
      { x: 32, y: 62 },
      { x: 45, y: 58 },
    ],
    events: [
      { id: 'e1', at: '04:55', label: 'Weigh dispatch', detail: 'Net 26,100 kg · bridge', kind: 'ok' },
      { id: 'e2', at: '05:02', label: 'Seal applied', detail: 'SL-88408 · compartment A/B', kind: 'ok' },
      { id: 'e3', at: '05:10', label: 'Gate exit', detail: 'Port east gate', kind: 'ok' },
      { id: 'e4', at: '07:22', label: 'GPS dark', detail: 'No ping 47 min · HIGH alert', kind: 'bad' },
    ],
  },
  {
    id: 'TRP-2403',
    product: 'Sharp sand',
    productKind: 'aggregate',
    vehicle: 'XYZ-F-07',
    driver: 'Yusuf Bello',
    fleet: 'owned',
    origin: 'Quay stockpile',
    destination: 'Ibadan Yard',
    status: 'in_transit',
    netKg: 27500,
    sealNo: 'SL-88399',
    progress: 51,
    trail: [
      { x: 16, y: 74 },
      { x: 26, y: 66 },
      { x: 38, y: 60 },
      { x: 50, y: 54 },
      { x: 56, y: 52 },
    ],
    events: [
      { id: 'e1', at: '06:30', label: 'Weigh dispatch', detail: 'Net 27,500 kg', kind: 'ok' },
      { id: 'e2', at: '06:38', label: 'Seal applied', detail: 'SL-88399', kind: 'ok' },
      { id: 'e3', at: '07:45', label: 'Long stop', detail: '38 min near perimeter road', kind: 'warn' },
    ],
  },
]

export const stock: StockRow[] = [
  { product: 'Diesel (AGO)', opening: 420000, produced: 85000, loaded: 112400, closing: 390760, unit: 'L', variancePct: -0.44 },
  { product: 'LPFO', opening: 210000, produced: 40000, loaded: 52200, closing: 196000, unit: 'L', variancePct: -0.92 },
  { product: 'Cement (bags)', opening: 18400, produced: 6200, loaded: 7100, closing: 17480, unit: 'bags', variancePct: -0.11 },
  { product: 'Granite', opening: 2400, produced: 680, loaded: 920, closing: 2155, unit: 't', variancePct: -0.23 },
]

export const kpis = [
  { label: 'Active trips', value: '18', hint: '6 owned · 12 contractor' },
  { label: 'Open alerts', value: '4', hint: '1 critical hold' },
  { label: 'Oil variance today', value: '−0.92%', hint: 'LPFO over tolerance' },
  { label: 'POD confirmed', value: '94%', hint: 'Last 7 days' },
]

export const portChecks = [
  { title: 'Fence line cameras', status: 'Live', note: '12 zones · sterile strip clear' },
  { title: 'Exit searches today', status: '37', note: '2 recoveries logged' },
  { title: 'Tank outlet seals', status: 'Intact', note: 'All manifolds dual-logged' },
  { title: 'Near-fence staging', status: 'Blocked', note: 'Policy: 8 m setback enforced' },
]
