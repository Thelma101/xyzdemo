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
  productKind: 'oil' | 'aggregate' | 'bagged'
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

export const alerts: Alert[] = [
  {
    id: 'A-1042',
    severity: 'critical',
    title: 'Seal opened on the road',
    plain: 'Someone opened this tanker before it reached the customer.',
    detail: 'Tanker XYZ-T-18 · seal SL-88421 opened away from the approved road',
    tripId: 'TRP-2408',
    ago: '6 min ago',
  },
  {
    id: 'A-1041',
    severity: 'high',
    title: 'Oil in the tank does not match the books',
    plain: 'About 1,840 litres of LPFO is missing from today’s tank check.',
    detail: 'Tank dip vs records: −1,840 L (over the allowed gap)',
    tripId: 'STOCK-OIL',
    ago: '22 min ago',
  },
  {
    id: 'A-1039',
    severity: 'high',
    title: 'Truck tracker went silent',
    plain: 'We cannot see where contractor truck ABC-492 is right now.',
    detail: 'No GPS signal for 47 minutes',
    tripId: 'TRP-2405',
    ago: '41 min ago',
  },
  {
    id: 'A-1037',
    severity: 'medium',
    title: 'Long stop in a strange place',
    plain: 'Truck sat still for 38 minutes near the fence road — worth checking.',
    detail: 'XYZ-F-07 idle 38 min near perimeter road',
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
    qtyLabel: 'Loaded quantity',
    qtyValue: '28,400 L',
    measureHow: 'Flow meter + tank compartment marks',
    sealNo: 'SL-88421',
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
      { id: 'e1', at: '06:12', label: 'Quantity recorded', detail: '28,400 L from flow meter · photo of compartment marks', kind: 'ok' },
      { id: 'e2', at: '06:18', label: 'Seal locked', detail: 'SL-88421 · two people signed · photo saved', kind: 'ok' },
      { id: 'e3', at: '06:24', label: 'Left the gate', detail: 'Port west gate · officer Uche', kind: 'ok' },
      { id: 'e4', at: '07:51', label: 'Left the approved road', detail: 'Truck went off the normal route', kind: 'warn' },
      { id: 'e5', at: '08:04', label: 'Seal opened', detail: 'Alert raised · payment paused until reviewed', kind: 'bad' },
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
    qtyLabel: 'Loaded quantity',
    qtyValue: '620 bags',
    measureHow: 'Bag count + load photos',
    sealNo: 'SL-88419',
    progress: 44,
    trail: [
      { x: 14, y: 72 },
      { x: 28, y: 68 },
      { x: 40, y: 60 },
      { x: 52, y: 58 },
    ],
    events: [
      { id: 'e1', at: '07:02', label: 'Quantity recorded', detail: '620 bags counted · photos of load', kind: 'ok' },
      { id: 'e2', at: '07:09', label: 'Seal locked', detail: 'SL-88419 on curtain + rear', kind: 'ok' },
      { id: 'e3', at: '07:15', label: 'Left the gate', detail: 'Plant north gate', kind: 'ok' },
      { id: 'e4', at: '08:20', label: 'On the road', detail: 'On approved route · due ~10:05', kind: 'info' },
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
    qtyLabel: 'Loaded quantity',
    qtyValue: '18 buckets',
    measureHow: 'Loader bucket count (calibrated)',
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
      { id: 'e1', at: '05:40', label: 'Quantity recorded', detail: '18 loader buckets · photo at load', kind: 'ok' },
      { id: 'e2', at: '05:48', label: 'Seal locked', detail: 'SL-88411', kind: 'ok' },
      { id: 'e3', at: '07:55', label: 'Customer confirmed receipt', detail: 'Code sent to phone · photo at site · location matched', kind: 'ok' },
      { id: 'e4', at: '08:01', label: 'Trip closed', detail: 'No problem found · transporter can be paid', kind: 'ok' },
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
    qtyLabel: 'Loaded quantity',
    qtyValue: '26,100 L',
    measureHow: 'Flow meter',
    sealNo: 'SL-88408',
    progress: 38,
    trail: [
      { x: 18, y: 70 },
      { x: 32, y: 62 },
      { x: 45, y: 58 },
    ],
    events: [
      { id: 'e1', at: '04:55', label: 'Quantity recorded', detail: '26,100 L from flow meter', kind: 'ok' },
      { id: 'e2', at: '05:02', label: 'Seal locked', detail: 'SL-88408 · compartments A/B', kind: 'ok' },
      { id: 'e3', at: '05:10', label: 'Left the gate', detail: 'Port east gate', kind: 'ok' },
      { id: 'e4', at: '07:22', label: 'Tracker went silent', detail: 'No signal 47 min · alert raised', kind: 'bad' },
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
    qtyLabel: 'Loaded quantity',
    qtyValue: '16 buckets',
    measureHow: 'Loader bucket count',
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
      { id: 'e1', at: '06:30', label: 'Quantity recorded', detail: '16 loader buckets', kind: 'ok' },
      { id: 'e2', at: '06:38', label: 'Seal locked', detail: 'SL-88399', kind: 'ok' },
      { id: 'e3', at: '07:45', label: 'Long stop', detail: '38 min near fence road', kind: 'warn' },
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
  { label: 'Trucks on the road', value: '18', hint: '6 company · 12 contractor' },
  { label: 'Problems open', value: '4', hint: '1 payment paused' },
  { label: 'Oil shortage today', value: '−0.92%', hint: 'LPFO tank check failed' },
  { label: 'Customer confirmed', value: '94%', hint: 'Last 7 days' },
]

export const portChecks = [
  { title: 'Fence cameras', status: 'On', note: 'Clear strip along the fence' },
  { title: 'Exit checks today', status: '37', note: '2 recoveries logged' },
  { title: 'Tank outlet seals', status: 'Intact', note: 'All locked and logged' },
  { title: 'Stacking near fence', status: 'Blocked', note: 'Keep materials 8 m away' },
]

export const measureGuide = [
  { product: 'Oil', method: 'Flow meter + tank dip each shift', note: 'Primary quantity control' },
  { product: 'Bagged goods', method: 'Count bags + photo the load', note: 'Spot-check sample bags when needed' },
  { product: 'Sand / granite', method: 'Count loader buckets', note: 'Pad or onboard truck scale optional later' },
]
