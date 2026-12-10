import { apiRequest } from './client'
import type {
  AtcQueueItem,
  FenceTripEvent,
  GuardReconciliationRow,
  MdAlgorithmConfig,
  SiteId,
  SitrepState,
  VmsPass,
  VmsRegistrationPayload,
  WeighbridgeTicket,
} from '../types'

export const vmsApi = {
  preRegister: (payload: VmsRegistrationPayload, token?: string | null) =>
    apiRequest<VmsPass>('/vms/registrations', {
      method: 'POST',
      siteId: payload.siteId,
      token,
      body: payload,
    }),

  listActive: (siteId: SiteId, token?: string | null) =>
    apiRequest<VmsPass[]>('/vms/passes?active=true', { siteId, token }),
}

export const securityApi = {
  getGuardReconciliation: (siteId: SiteId, token?: string | null) =>
    apiRequest<GuardReconciliationRow[]>('/security/guards/reconciliation', { siteId, token }),

  listSitreps: (siteId: SiteId, token?: string | null) =>
    apiRequest<SitrepState[]>('/sitrep/departments', { siteId, token }),

  updateSitrep: (
    siteId: SiteId,
    departmentId: string,
    payload: Pick<SitrepState, 'status' | 'reasonCode' | 'estimatedResolutionIso'>,
    token?: string | null
  ) =>
    apiRequest<SitrepState>(`/sitrep/departments/${departmentId}`, {
      method: 'PUT',
      siteId,
      token,
      body: payload,
    }),

  listFenceAlerts: (siteId: SiteId, token?: string | null) =>
    apiRequest<FenceTripEvent[]>('/perimeter/fence-tripping/alerts', { siteId, token }),
}

export const atcApi = {
  getQueue: (siteId: SiteId, token?: string | null) =>
    apiRequest<AtcQueueItem[]>('/atc/queue', { siteId, token }),

  getRules: (siteId: SiteId, token?: string | null) =>
    apiRequest<MdAlgorithmConfig>('/atc/rules', { siteId, token }),

  saveRules: (config: MdAlgorithmConfig, token?: string | null) =>
    apiRequest<MdAlgorithmConfig>('/atc/rules', {
      method: 'PUT',
      siteId: config.siteId,
      token,
      body: config,
    }),

  divertConsignment: (
    siteId: SiteId,
    consignmentId: string,
    splits: { targetSiteId: SiteId; trailerCount: number }[],
    token?: string | null
  ) =>
    apiRequest<{ ok: boolean }>(`/atc/consignments/${consignmentId}/divert`, {
      method: 'POST',
      siteId,
      token,
      body: { splits },
    }),
}

export const weighbridgeApi = {
  listTickets: (siteId: SiteId, token?: string | null) =>
    apiRequest<WeighbridgeTicket[]>('/weighbridge/readings', { siteId, token }),
}
