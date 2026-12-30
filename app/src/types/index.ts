export type SiteId = 'lagos' | 'okiiri' | 'ibadan1' | 'ibadan2' | 'crossriver'

export type UserRole =
  | 'MD'
  | 'CSO'
  | 'FLOOR_SUPERVISOR'
  | 'GATE_OFFICER'
  | 'WEIGHBRIDGE_OPERATOR'
  | 'SUPPLY_CHAIN'
  | 'PRODUCTION_SUPERVISOR'
  | 'GATE_MARSHAL'
  | 'SUPPLIER'
  | 'SUPPLY_CHAIN_MANAGER'
  | 'GATE_SECURITY'
  | 'YARD_MARSHAL'
  | 'ADMIN'

export interface AuthUser {
  id: string
  name: string
  role: UserRole
  allowedSites: SiteId[]
}

// Module 1: VMS
export interface VmsRegistrationPayload {
  fullName: string
  phone: string
  email: string
  company: string
  nin: string
  hostStaffId: string
  siteId: SiteId
  zone: string
  purpose: string
  slotStartIso: string
  slotEndIso: string
}

export interface VmsPass {
  bookingRef: string
  qrPayload: string
  status: 'PENDING_HOST' | 'APPROVED' | 'CLEARED' | 'OVERSTAY' | 'CHECKED_OUT'
  matchScore?: number
  verifiedVia?: 'NIMC' | 'LOCAL_PGVECTOR'
}

// Module 2: Security, Guard Audit, SITREP & Perimeter
export interface GuardReconciliationRow {
  vendorId: string
  vendorName: string
  siteId: SiteId
  contractedHeadcount: number
  verifiedUniqueGuards: number
  variancePct: number
  overbillNgn: number
}

export interface SitrepState {
  departmentId: string
  departmentName: string
  productLine: string
  status: 'OPERATIONAL' | 'STOP_WORK'
  reasonCode?: 'CONVEYOR_BREAKDOWN' | 'STORAGE_FULL' | 'POWER_UTILITY' | 'SCHEDULED_MAINTENANCE'
  estimatedResolutionIso?: string
  updatedAtIso: string
}

export interface FenceTripEvent {
  alertId: string
  siteId: SiteId
  sectorId: string
  cameraId: string
  triggeredAtIso: string
  ptzDispatched: boolean
}

// Module 3: Yard ATC & MD Operations Algorithm
export type SupplierTier = 'INTERNAL_DEPOT' | 'CONTRACT_SUPPLIER' | 'SPOT_SUPPLIER'
export type TrafficLight = 'GREEN' | 'AMBER' | 'RED'

export interface MdAlgorithmConfig {
  siteId: SiteId
  tierWeights: Record<SupplierTier, number>
  slotGraceMinutes: number
  bayCapacityByProduct: Record<string, number>
}

export interface AtcQueueItem {
  tripId: string
  plate: string
  driverName: string
  product: string
  tier: SupplierTier
  slotIso: string
  light: TrafficLight
  stagingCheckedIn: boolean
  delayedEnRoute: boolean
  consignmentId?: string
}

// Module 4: Weighbridge IoT
export interface WeighbridgeTicket {
  ticketNo: string
  siteId: SiteId
  plate: string
  product: string
  direction: 'INBOUND' | 'OUTBOUND'
  firstPassKg: number
  secondPassKg?: number
  netKg?: number
  waybillKg: number
  variancePct?: number
  varianceAlert: boolean
  hmacSignature: string
  anprSnapshotUrl: string
  overheadSnapshotUrl: string
  capturedAtIso: string
}
