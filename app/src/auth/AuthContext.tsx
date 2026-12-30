import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '../api/services'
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
    role: 'ADMIN',
    label: 'System Administrator',
    shortLabel: 'ADM',
    userName: 'System Administrator',
    homeRoute: '/',
    allowedRoutes: ['/', '/atc', '/weighbridge', '/vms', '/security'],
    summary: 'Full system access across all modules',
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
    role: 'PRODUCTION_SUPERVISOR',
    label: 'Production Supervisor',
    shortLabel: 'SUP',
    userName: 'Production Supervisor',
    homeRoute: '/weighbridge',
    allowedRoutes: ['/weighbridge', '/security'],
    summary: 'Plant line status and weighbridge tickets',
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
    role: 'GATE_SECURITY',
    label: 'Gate Security',
    shortLabel: 'GATE',
    userName: 'Gate Security',
    homeRoute: '/vms',
    allowedRoutes: ['/vms', '/atc'],
    summary: 'Visitor check-in, NIN/face verification, and Green/Amber/Red truck gate clearances',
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
    role: 'YARD_MARSHAL',
    label: 'Yard Marshal',
    shortLabel: 'YARD',
    userName: 'Yard Marshal',
    homeRoute: '/atc',
    allowedRoutes: ['/atc'],
    summary: 'Truck queue, staging check-in, and gate clearances',
  },
  {
    role: 'SUPPLY_CHAIN_MANAGER',
    label: 'Supply Chain Manager',
    shortLabel: 'SCM',
    userName: 'Supply Chain Manager',
    homeRoute: '/atc',
    allowedRoutes: ['/', '/atc', '/weighbridge'],
    summary: 'Truck queue, shipment movement, and weighbridge checks',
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

const TOKEN_KEY = 'ops_token'
const USER_KEY = 'ops_user'

interface StoredUser {
  id: string
  email: string
  fullName: string
  role: string
}

interface AuthContextValue {
  user: AuthUser
  roleProfile: RoleProfile
  token: string | null
  ready: boolean
  live: boolean
  siteId: SiteId
  setSiteId: (site: SiteId) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  canAccess: (roles: UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

function toUserRole(role: string): UserRole {
  const known = ROLE_PROFILES.map((r) => r.role)
  return (known.includes(role as UserRole) ? role : 'MD') as UserRole
}

function profileFor(role: UserRole): RoleProfile {
  return ROLE_PROFILES.find((r) => r.role === role) ?? ROLE_PROFILES[0]
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [stored, setStored] = useState<StoredUser | null>(null)
  const [ready, setReady] = useState(false)
  const [siteId, setSiteId] = useState<SiteId>(
    (import.meta.env.VITE_DEFAULT_SITE_ID as SiteId | undefined) ?? 'lagos'
  )

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY)
    if (!savedToken) {
      setReady(true)
      return
    }
    authApi
      .me(savedToken)
      .then((me) => {
        setToken(savedToken)
        setStored({
          id: me.id,
          email: me.email,
          fullName: me.fullName,
          role: me.role,
        })
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
        setToken(null)
        setStored(null)
      })
      .finally(() => setReady(true))
  }, [])

  const role = toUserRole(stored?.role ?? 'MD')
  const roleProfile = profileFor(role)

  const user: AuthUser = {
    id: stored?.id ?? 'guest',
    name: stored?.fullName ?? 'Guest',
    role,
    allowedSites: ['lagos', 'okiiri', 'ibadan1', 'ibadan2', 'crossriver'],
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      roleProfile: {
        ...roleProfile,
        userName: stored?.fullName ?? roleProfile.userName,
      },
      token,
      ready,
      live: Boolean(token),
      siteId,
      setSiteId,
      login: async (email, password) => {
        const result = await authApi.login(email.trim(), password)
        localStorage.setItem(TOKEN_KEY, result.token)
        localStorage.setItem(USER_KEY, JSON.stringify(result.user))
        setToken(result.token)
        setStored(result.user)
      },
      logout: () => {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
        setToken(null)
        setStored(null)
      },
      canAccess: (roles) => roles.includes(role),
    }),
    [user, roleProfile, stored, token, ready, siteId, role]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
