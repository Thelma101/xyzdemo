import { createContext, useContext, useState, type ReactNode } from 'react'
import type { AuthUser, SiteId, UserRole } from '../types'

interface AuthContextValue {
  user: AuthUser
  token: string | null
  siteId: SiteId
  setSiteId: (site: SiteId) => void
  canAccess: (roles: UserRole[]) => boolean
}

const defaultUser: AuthUser = {
  id: 'usr-md-01',
  name: 'Operations Admin',
  role: 'MD',
  allowedSites: ['lagos', 'okiiri', 'ibadan1', 'ibadan2', 'crossriver'],
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [siteId, setSiteId] = useState<SiteId>(
    (import.meta.env.VITE_DEFAULT_SITE_ID as SiteId | undefined) ?? 'lagos'
  )

  const value: AuthContextValue = {
    user: defaultUser,
    token: null, // Populated by SSO / JWT login flow when backend auth is connected
    siteId,
    setSiteId,
    canAccess: (roles) => roles.includes(defaultUser.role),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
