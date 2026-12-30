import { apiRequest } from './client'
import { facilityCode } from './mappers'
import type { SiteId } from '../types'

export interface LoginResponse {
  token: string
  user: {
    id: string
    email: string
    fullName: string
    role: string
  }
}

export const authApi = {
  login: (email: string, password: string) =>
    apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: { email, password },
    }),

  me: (token: string) =>
    apiRequest<LoginResponse['user']>('/auth/me', { token }),

  status: () =>
    apiRequest<{ demoOpen: boolean; demoTools: boolean; hints: boolean }>('/auth/status'),
}

export const liveApi = {
  sitrep: (token: string) => apiRequest<unknown>('/sitrep', { token }),

  updateSitrep: (
    token: string,
    payload: {
      departmentName: string
      status: 'OPERATIONAL' | 'STOP_WORK'
      reasonCode?: string
      estimatedResumeAt?: string
      updatedBy: string
      facilityCode?: string
    }
  ) =>
    apiRequest<unknown>('/sitrep', {
      method: 'PUT',
      token,
      body: payload,
    }),

  queue: (token: string, siteId: SiteId) =>
    apiRequest<unknown>(`/atc/queue?facility=${facilityCode(siteId)}`, { token }),

  weighbridge: (token: string) => apiRequest<unknown>('/weighbridge/records', { token }),

  bookings: (token: string) => apiRequest<unknown>('/vms/bookings', { token }),

  overstays: (token: string) => apiRequest<unknown>('/vms/overstays', { token }),

  createBooking: (
    token: string,
    payload: {
      fullName: string
      phone: string
      nin: string
      hostStaffId: string
      hostName: string
      facilityCode: string
      purpose: string
      slotTime: string
      company?: string
    }
  ) =>
    apiRequest<unknown>('/vms/bookings', {
      method: 'POST',
      token,
      body: payload,
    }),

  guards: (token: string) => apiRequest<unknown>('/security/guards', { token }),

  posts: (token: string) => apiRequest<unknown>('/security/posts', { token }),

  fenceEvents: (token: string) =>
    apiRequest<unknown>('/perimeter/events?status=ACTIVE', { token }),

  demoScaleLock: (token: string, siteId: SiteId) =>
    apiRequest<unknown>('/weighbridge/demo/scale-lock', {
      method: 'POST',
      token,
      body: { facilityCode: facilityCode(siteId) },
    }),

  demoBreach: (token: string, sectorCode: string) =>
    apiRequest<unknown>('/perimeter/demo/breach', {
      method: 'POST',
      token,
      body: { sectorCode },
    }),
}
