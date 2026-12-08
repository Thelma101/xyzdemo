export type Severity = 'critical' | 'high' | 'medium'
export type TripStatus = 'loading' | 'in_transit' | 'delivered' | 'held'

export interface Alert {
  id: string
  severity: Severity
  title: string
  detail: string
  tripId: string
  ago: string
  plain: string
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
  vehicle: string
  driver: string
  fleet: 'owned' | 'contractor'
  origin: string
  destination: string
  status: TripStatus
  qtyLabel: string
  qtyValue: string
  measureHow: string
  sealNo: string
  mismatch?: string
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

export const products = [
  'Cooking oil',
  'Noodles',
  'Seasoning cubes',
  'Soya beans',
  'Shea butter (export)',
]

export const alerts: Alert[] = [
  {
    id: 'A-1042',
    severity: 'critical',
    title: 'Seal opened before export gate',
    plain: 'Shea butter truck seal was broken on site — load held.',
    detail: 'XYZ-T-18 · seal SL-88421 · VMS camera 4',
    tripId: 'TRP-2408',
    ago: '6 min ago',
  },
  {
    id: 'A-1041',
    severity: 'high',
    title: 'Weighbridge quantity mismatch',
    plain: 'Cooking oil left lighter than booked after weigh-out.',
    detail: 'Ticket WB-5521 · gap over tolerance',
    tripId: 'STOCK-QTY',
    ago: '22 min ago',
  },
  {
    id: 'A-1039',
    severity: 'high',
    title: 'Gate queue backlog',
    plain: 'Too many trucks at inbound — traffic control alert.',
    detail: 'Inbound lane · 11 trucks waiting',
    tripId: 'TRAFFIC',
    ago: '41 min ago',
  },
  {
    id: 'A-1037',
    severity: 'medium',
    title: 'Camera offline',
    plain: 'VMS camera on warehouse B is not recording.',
    detail: 'Cam-07 · Security desk notified',
    tripId: 'VMS',
    ago: '1 hr ago',
  },
]

export const trips: Trip[] = [
  {
    id: 'TRP-2408',
    product: 'Shea butter (export)',
    vehicle: 'XYZ-T-18',
    driver: 'Chidi Okonkwo',
    fleet: 'owned',
    origin: 'Pack house',
    destination: 'Export gate / port',
    status: 'held',
    qtyLabel: 'Weighbridge net',
    qtyValue: '18.4 t',
    measureHow: 'Weighbridge ticket WB-5521',
    sealNo: 'SL-88421',
    progress: 55,
    trail: [
      { x: 12, y: 78 },
      { x: 28, y: 68 },
      { x: 44, y: 58 },
      { x: 58, y: 48 },
      { x: 64, y: 36 },
    ],
    events: [
      { id: 'e1', at: '06:12', label: 'Weighed out', detail: 'Net 18.4 t · ticket WB-5521', kind: 'ok' },
      { id: 'e2', at: '06:18', label: 'Seal locked', detail: 'SL-88421 · photo saved', kind: 'ok' },
      { id: 'e3', at: '06:40', label: 'Traffic cleared', detail: 'Released from holding bay', kind: 'info' },
      { id: 'e4', at: '07:51', label: 'Seal opened', detail: 'Seen on VMS cam 4 · load held', kind: 'bad' },
    ],
  },
  {
    id: 'TRP-2407',
    product: 'Noodles',
    vehicle: 'ABC-771',
    driver: 'Ibrahim Musa',
    fleet: 'contractor',
    origin: 'Warehouse A',
    destination: 'Distributor hub',
    status: 'in_transit',
    qtyLabel: 'Weighbridge net',
    qtyValue: '12.6 t',
    measureHow: 'Weighbridge + carton count',
    sealNo: 'SL-88419',
    progress: 44,
    trail: [
      { x: 14, y: 72 },
      { x: 28, y: 68 },
      { x: 40, y: 60 },
      { x: 52, y: 58 },
    ],
    events: [
      { id: 'e1', at: '07:02', label: 'Weighed out', detail: 'Net 12.6 t', kind: 'ok' },
      { id: 'e2', at: '07:09', label: 'Seal locked', detail: 'SL-88419', kind: 'ok' },
      { id: 'e3', at: '07:15', label: 'Gate exit', detail: 'Outbound lane clear', kind: 'ok' },
      { id: 'e4', at: '08:20', label: 'On the road', detail: 'Tracker live', kind: 'info' },
    ],
  },
  {
    id: 'TRP-2406',
    product: 'Seasoning cubes',
    vehicle: 'XYZ-F-12',
    driver: 'Tunde Adeyemi',
    fleet: 'owned',
    origin: 'Warehouse B',
    destination: 'City depot',
    status: 'delivered',
    qtyLabel: 'Weighbridge net',
    qtyValue: '9.8 t',
    measureHow: 'Weighbridge ticket',
    sealNo: 'SL-88411',
    mismatch: 'Within allowed gap',
    progress: 100,
    trail: [
      { x: 10, y: 75 },
      { x: 30, y: 65 },
      { x: 55, y: 50 },
      { x: 78, y: 42 },
      { x: 88, y: 38 },
    ],
    events: [
      { id: 'e1', at: '05:40', label: 'Weighed out', detail: 'Net 9.8 t', kind: 'ok' },
      { id: 'e2', at: '05:48', label: 'Seal locked', detail: 'SL-88411', kind: 'ok' },
      { id: 'e3', at: '07:55', label: 'Customer confirmed', detail: 'Phone code + photo', kind: 'ok' },
      { id: 'e4', at: '08:01', label: 'Trip closed', detail: 'Quantity OK', kind: 'ok' },
    ],
  },
  {
    id: 'TRP-2405',
    product: 'Cooking oil',
    vehicle: 'ABC-492',
    driver: 'Emeka Nwosu',
    fleet: 'contractor',
    origin: 'Oil bay',
    destination: 'Regional store',
    status: 'in_transit',
    qtyLabel: 'Weighbridge net',
    qtyValue: '21.2 t',
    measureHow: 'Weighbridge ticket WB-5510',
    sealNo: 'SL-88408',
    progress: 38,
    trail: [
      { x: 18, y: 70 },
      { x: 32, y: 62 },
      { x: 45, y: 58 },
    ],
    events: [
      { id: 'e1', at: '04:55', label: 'Weighed out', detail: 'Net 21.2 t', kind: 'ok' },
      { id: 'e2', at: '05:02', label: 'Seal locked', detail: 'SL-88408', kind: 'ok' },
      { id: 'e3', at: '05:10', label: 'Gate exit', detail: 'Traffic slot 05:05', kind: 'ok' },
      { id: 'e4', at: '07:22', label: 'Quantity watch', detail: 'Booked vs weighed — under review', kind: 'warn' },
    ],
  },
  {
    id: 'TRP-2403',
    product: 'Soya beans',
    vehicle: 'XYZ-F-07',
    driver: 'Yusuf Bello',
    fleet: 'owned',
    origin: 'Silo yard',
    destination: 'Export staging',
    status: 'in_transit',
    qtyLabel: 'Weighbridge net',
    qtyValue: '30.1 t',
    measureHow: 'Weighbridge ticket',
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
      { id: 'e1', at: '06:30', label: 'Weighed out', detail: 'Net 30.1 t', kind: 'ok' },
      { id: 'e2', at: '06:38', label: 'Seal locked', detail: 'SL-88399', kind: 'ok' },
      { id: 'e3', at: '07:45', label: 'Holding bay', detail: 'Waiting outbound traffic slot', kind: 'info' },
    ],
  },
]

export const stock: StockRow[] = [
  { product: 'Cooking oil', opening: 420, produced: 85, loaded: 112, closing: 390, unit: 't', variancePct: -0.72 },
  { product: 'Noodles', opening: 18400, produced: 6200, loaded: 7100, closing: 17480, unit: 'ctns', variancePct: -0.11 },
  { product: 'Seasoning cubes', opening: 9600, produced: 2100, loaded: 2400, closing: 9280, unit: 'ctns', variancePct: -0.21 },
  { product: 'Soya beans', opening: 2400, produced: 680, loaded: 920, closing: 2155, unit: 't', variancePct: -0.23 },
  { product: 'Shea butter', opening: 310, produced: 40, loaded: 55, closing: 292, unit: 't', variancePct: -0.95 },
]

export const kpis = [
  { label: 'Trucks on site / road', value: '18', hint: '6 owned · 12 contractor' },
  { label: 'Open alerts', value: '4', hint: '1 load held' },
  { label: 'Weigh tickets today', value: '47', hint: 'All linked to trips' },
  { label: 'Cameras online', value: '23/24', hint: '1 VMS offline' },
]

export const securityChecks = [
  { title: 'VMS cameras', status: '23/24', note: 'Warehouse B cam offline' },
  { title: 'Gate traffic', status: 'Busy', note: '11 trucks in inbound queue' },
  { title: 'Weighbridge', status: 'Online', note: 'Last ticket 2 min ago' },
  { title: 'Export lane', status: 'Open', note: 'Seal + weight required' },
]

export const measureGuide = [
  { product: 'Cooking oil', method: 'Weighbridge', note: 'Gross / tare / net ticket' },
  { product: 'Noodles & cubes', method: 'Weighbridge + carton count', note: 'Ticket linked to load photos' },
  { product: 'Soya beans', method: 'Weighbridge', note: 'Net tonnes per trip' },
  { product: 'Shea butter (export)', method: 'Weighbridge + seal', note: 'Export gate checks both' },
]
