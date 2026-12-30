import type {
  AtcTruck,
  DepartmentSitrep,
  DutyPost,
  FenceSector,
  GuardVendorAudit,
  SupplierTier,
  TrafficLight,
  VisitorRecord,
  WeighReading,
} from '../data'
import type { SiteId } from '../types'

export function facilityCode(siteId: SiteId): string {
  if (siteId === 'lagos') return 'LAGOS'
  if (siteId === 'ibadan1') return 'IBADAN1'
  if (siteId === 'ibadan2') return 'IBADAN2'
  if (siteId === 'okiiri') return 'OKIIRI'
  return 'CROSSRIVER'
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : null
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : []
}

function str(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function num(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function formatSlot(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })
}

function mapTier(value: string): SupplierTier {
  if (value === 'INTERNAL_DEPOT' || value === 'CONTRACT_SUPPLIER' || value === 'SPOT_SUPPLIER') {
    return value
  }
  return 'CONTRACT_SUPPLIER'
}

function mapLight(value: string): TrafficLight {
  if (value === 'GREEN' || value === 'AMBER' || value === 'RED') return value
  return 'AMBER'
}

export function mapSitrep(payload: unknown): DepartmentSitrep[] {
  const root = asRecord(payload)
  const departments = asArray(root?.departments ?? payload)
  return departments.map((item, index) => {
    const row = asRecord(item) ?? {}
    const products = asArray(row.affectedProducts).map((p) => String(p)).join(' / ')
    return {
      id: str(row.id, `DEP-${index + 1}`),
      name: str(row.departmentName, 'Plant line'),
      productLine: products || 'General',
      status: str(row.status) === 'STOP_WORK' ? 'STOP_WORK' : 'OPERATIONAL',
      reason: str(row.reasonCode).replace(/_/g, ' ') || undefined,
    }
  })
}

export function mapQueue(payload: unknown): AtcTruck[] {
  return asArray(payload).map((item, index) => {
    const row = asRecord(item) ?? {}
    const facility = asRecord(row.facility)
    const checkedIn = Boolean(row.checkInAtStagingTime)
    return {
      id: str(row.id, `ATC-${index + 1}`),
      plate: str(row.plateNumber, '—'),
      driver: str(row.driverName, 'Driver'),
      product: str(row.productType, 'Cargo').replace(/_/g, ' '),
      tier: mapTier(str(row.supplierTier)),
      slotTime: formatSlot(str(row.scheduledSlotTime)),
      location: checkedIn
        ? `${str(facility?.name, 'Staging')} (Checked In)`
        : str(row.status, 'En Route').replace(/_/g, ' '),
      light: mapLight(str(row.signalState)),
      etaMin: num(row.etaMinutes),
      delayed: Boolean(row.isDelayedReordered),
      consignmentId: str(asRecord(row.consignment)?.reference) || undefined,
    }
  })
}

export function mapWeighReadings(payload: unknown): WeighReading[] {
  const grouped = new Map<string, WeighReading>()
  for (const item of asArray(payload)) {
    const row = asRecord(item) ?? {}
    const ticketNo = str(row.ticketNumber, str(row.id, 'WB'))
    const truck = asRecord(row.truck)
    const current = grouped.get(ticketNo) ?? {
      ticketNo,
      plate: str(truck?.plateNumber, '—'),
      product: str(truck?.productType, 'Cargo').replace(/_/g, ' '),
      direction: 'INBOUND' as const,
      pass1Kg: 0,
      pass2Kg: 0,
      netKg: 0,
      waybillKg: num(row.waybillDeclaredKg),
      variancePct: num(row.variancePercent),
      hmac: 'SEALED',
      cameraSnap: str(row.snapshotUrl, 'Photo saved'),
      syncState: 'CLOUD_SYNCED' as const,
      flagged: Boolean(row.isFlagged),
      time: formatSlot(str(row.capturedAt)),
    }
    const pass = str(row.passSequence)
    const weight = num(row.weightKg)
    if (pass === 'FIRST_PASS' || str(row.passType) === 'GROSS') current.pass1Kg = weight
    if (pass === 'SECOND_PASS' || str(row.passType) === 'TARE') current.pass2Kg = weight
    if (row.netWeightKg != null) current.netKg = num(row.netWeightKg)
    if (row.variancePercent != null) current.variancePct = Number(num(row.variancePercent).toFixed(2))
    current.flagged = current.flagged || Boolean(row.isFlagged)
    grouped.set(ticketNo, current)
  }
  return [...grouped.values()].map((row) => ({
    ...row,
    netKg: row.netKg || Math.abs(row.pass1Kg - row.pass2Kg),
  }))
}

function mapVisitorStatus(status: string, overstay: boolean): VisitorRecord['status'] {
  if (overstay) return 'OVERSTAY'
  if (status === 'PENDING_APPROVAL') return 'PENDING_HOST'
  if (status === 'CHECKED_OUT') return 'CHECKED_OUT'
  return 'CLEARED'
}

export function mapVisitors(bookings: unknown, overstays: unknown): VisitorRecord[] {
  const overstayRefs = new Set(
    asArray(overstays).map((item) => str(asRecord(item)?.bookingRef)).filter(Boolean)
  )
  return asArray(bookings).map((item, index) => {
    const row = asRecord(item) ?? {}
    const visitor = asRecord(row.visitor)
    const zones = asArray(row.allowedZones).map((z) => String(z)).join(', ')
    const status = str(row.status)
    const overstay = overstayRefs.has(str(row.bookingRef))
    return {
      id: str(row.id, `V-${index + 1}`),
      bookingRef: str(row.bookingRef, `VMS-${index + 1}`),
      name: str(visitor?.fullName, 'Visitor'),
      company: str(visitor?.company, '—'),
      ninHash: visitor?.nimcVerified ? 'NIN verified' : 'Pending NIN',
      host: str(row.hostName, 'Host'),
      zone: zones || 'Main Gate',
      slot: formatSlot(str(row.slotTime)),
      type: visitor?.nimcVerified ? 'Repeat (Local Cache)' : 'First-Time (NIMC)',
      matchScore: 0,
      clearanceTime: '—',
      status: mapVisitorStatus(status, overstay),
      lastCheckpoint: status.replace(/_/g, ' '),
    }
  })
}

export function mapGuards(payload: unknown): GuardVendorAudit[] {
  const byVendor = new Map<string, GuardVendorAudit>()
  for (const item of asArray(payload)) {
    const row = asRecord(item) ?? {}
    const vendor = str(row.vendorName, 'Security vendor')
    const current = byVendor.get(vendor) ?? {
      vendor,
      zone: str(asRecord(row.assignedPost)?.name, 'Site'),
      contracted: 0,
      verified: 0,
      variancePct: 0,
      monthlyOverbillNgn: 0,
    }
    current.contracted += 1
    if (row.currentShift) current.verified += 1
    byVendor.set(vendor, current)
  }
  return [...byVendor.values()].map((row) => {
    const gap = row.contracted - row.verified
    return {
      ...row,
      variancePct: row.contracted ? Number(((-(gap / row.contracted) * 100).toFixed(1))) : 0,
    }
  })
}

export function mapPosts(postsPayload: unknown, guardsPayload: unknown): DutyPost[] {
  const guards = asArray(guardsPayload)
  return asArray(postsPayload).map((item, index) => {
    const post = asRecord(item) ?? {}
    const assigned = guards
      .map((g) => asRecord(g))
      .find((g) => str(g?.assignedPostId) === str(post.id) || str(asRecord(g?.assignedPost)?.code) === str(post.code))
    const onDuty = Boolean(assigned?.currentShift)
    return {
      id: str(post.id, `DP-${index + 1}`),
      name: str(post.name, 'Duty post'),
      guard: str(assigned?.fullName, 'Unassigned'),
      lastCheck: onDuty ? 'On shift' : 'No current check-in',
      method: post.nfcTagId ? 'NFC + GPS' : 'Biometric',
      status: onDuty ? 'ACTIVE' : 'POST_UNATTENDED',
    }
  })
}

export function mapFenceEvents(payload: unknown): FenceSector[] {
  return asArray(payload).map((item, index) => {
    const row = asRecord(item) ?? {}
    const code = str(row.sectorCode, `SEC-${index + 1}`)
    return {
      id: code,
      label: code.replace(/_/g, ' '),
      camera: str(row.ptzCameraPreset, 'Nearest PTZ camera'),
      x: 20 + (index % 3) * 28,
      y: 22 + Math.floor(index / 3) * 30,
    }
  })
}
