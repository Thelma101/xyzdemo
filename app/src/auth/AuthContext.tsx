import { createContext, useContext, useState, type ReactNode } from 'react'
import type { AuthUser, SiteId, UserRole } from '../types'

export interface RoleProfile {
  role: UserRole
  label: string
  shortLabel: string
  userName: string
  homeRoute: string
  allowedRoutes: string[]
  summary: string
}

export const ROLE_PROFILES: RoleProfile[] = [
  {
    role: 'MD',
    label: 'Managing Director (MD)',
    shortLabel: 'MD',
    userName: 'Managing Director',
    homeRoute: '/',
    allowedRoutes: ['/', '/atc', '/weighbridge', '/vms', '/security'],
    summary: 'Full executive access across all sites, priority settings, and audit alerts',
  },
  {
    role: 'CSO',
    label: 'Chief Security Officer (CSO)',
    shortLabel: 'CSO',
    userName: 'Chief Security Officer',
    homeRoute: '/security',
    allowedRoutes: ['/', '/vms', '/security'],
    summary: 'Visitor logs, overstay alerts, guard attendance vs. vendor bills, and fence alerts',
  },
  {
    role: 'FLOOR_SUPERVISOR',
    label: 'Floor Supervisor',
    shortLabel: 'SUP',
    userName: 'Plant Floor Supervisor',
    homeRoute: '/security',
    allowedRoutes: ['/security', '/atc'],
    summary: 'Plant line status (Running / Stop Work) synced live to Gate & Truck Queue',
  },
  {
    role: 'GATE_OFFICER',
    label: 'Gate Officer',
    shortLabel: 'GATE',
    userName: 'Main Gate Officer',
    homeRoute: '/vms',
    allowedRoutes: ['/vms', '/atc'],
    summary: 'Visitor check-in, NIN/face verification, and Green/Amber/Red truck gate clearances',
  },
  {
    role: 'WEIGHBRIDGE_OPERATOR',
    label: 'Weighbridge Operator',
    shortLabel: 'WB',
    userName: 'Weighbridge Operator',
    homeRoute: '/weighbridge',
    allowedRoutes: ['/weighbridge'],
    summary: 'Read-only live scale weight, one-click lock with plate/cargo photo, and ticket ledger',
  },
]

interface AuthContextValue {
  user: AuthUser
  roleProfile: RoleProfile
  setRole: (role: UserRole) => void
  token: string | null
  siteId: SiteId
  setSiteId: (site: SiteId) => void
  canAccess: (roles: UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<UserRole>('MD')
  const [siteId, setSiteId] = useState<SiteId>(
    (import.meta.env.VITE_DEFAULT_SITE_ID as SiteId | undefined) ?? 'lagos'
  )

  const roleProfile = ROLE_PROFILES.find((r) => r.role === role) ?? ROLE_PROFILES[0]

  const user: AuthUser = {
    id: `usr-${role.toLowerCase()}`,
    name: roleProfile.userName,
    role,
    allowedSites: ['lagos', 'okiiri', 'ibadan1', 'ibadan2', 'crossriver'],
  }

  const value: AuthContextValue = {
    user,
    roleProfile,
    setRole: setRoleState,
    token: null, // Populated by SSO / JWT login flow when backend auth is connected
    siteId,
    setSiteId,
    canAccess: (roles) => roles.includes(role),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
