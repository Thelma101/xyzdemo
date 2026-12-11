import { useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Fingerprint,
  ShieldAlert,
  TrafficCone,
  Scale,
} from 'lucide-react'
import { ROLE_PROFILES, useAuth } from './auth/AuthContext'
import { useSitrepSocket } from './hooks/useSitrepSocket'
import { initialAtcQueue, initialSitreps, sites, type DepartmentSitrep } from './data'
import type { UserRole } from './types'
import SiteSwitcher from './components/SiteSwitcher'
import Overview from './pages/Overview'
import VmsGate from './pages/VmsGate'
import SecurityCommand from './pages/SecurityCommand'
import YardAtc from './pages/YardAtc'
import Weighbridge from './pages/Weighbridge'

const routeTitles: Record<string, string> = {
  '/': 'Command Overview',
  '/vms': 'Visitor & Gate Pass',
  '/security': 'Security & Plant Status',
  '/atc': 'Truck Queue & Dispatch',
  '/weighbridge': 'Automated Weighbridge',
}

export default function App() {
  const { roleProfile, setRole, siteId, setSiteId } = useAuth()
  const { connected } = useSitrepSocket(siteId)
  const location = useLocation()
  const navigate = useNavigate()
  const [sitreps, setSitreps] = useState<DepartmentSitrep[]>(initialSitreps)

  const currentSite = sites.find((s) => s.id === siteId) ?? sites[0]
  const stopWorkCount = sitreps.filter((s) => s.status === 'STOP_WORK').length
  const pageTitle = routeTitles[location.pathname] ?? 'Command Overview'
  const canSee = (path: string) => roleProfile.allowedRoutes.includes(path)

  function handleRoleChange(nextRole: UserRole) {
    setRole(nextRole)
    const profile = ROLE_PROFILES.find((r) => r.role === nextRole)
    if (profile) {
      navigate(profile.homeRoute)
    }
  }

  function handleToggleSitrep(id: string, reason?: string) {
    setSitreps((prev) =>
      prev.map((d) =>
        d.id === id
          ? d.status === 'OPERATIONAL'
            ? { ...d, status: 'STOP_WORK', reason: reason ?? 'Conveyor Breakdown' }
            : { ...d, status: 'OPERATIONAL', reason: undefined }
          : d
      )
    )
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'nav-item active' : 'nav-item'

  const showOperationsGroup = canSee('/') || canSee('/atc') || canSee('/weighbridge')
  const showSecurityGroup = canSee('/vms') || canSee('/security')

  return (
    <div className="console-shell">
      <aside className="sidebar">
        <Link to={roleProfile.homeRoute} className="sidebar-brand">
          <div className="brand-mark">OS</div>
          <div className="sidebar-brand-text">
            <h1>Operations Console</h1>
            <p>Logistics, Gate &amp; Security</p>
          </div>
        </Link>

        <nav className="sidebar-nav" aria-label="Primary">
          {showOperationsGroup && (
            <div>
              <div className="nav-group-label">Operations</div>
              <div className="nav-group">
                {canSee('/') && (
                  <NavLink to="/" end className={navClass}>
                    <LayoutDashboard size={16} />
                    <span>Command Overview</span>
                  </NavLink>
                )}
                {canSee('/atc') && (
                  <NavLink to="/atc" className={navClass}>
                    <TrafficCone size={16} />
                    <span>Truck Queue &amp; Dispatch</span>
                    <span className="nav-pill">{initialAtcQueue.length}</span>
                  </NavLink>
                )}
                {canSee('/weighbridge') && (
                  <NavLink to="/weighbridge" className={navClass}>
                    <Scale size={16} />
                    <span>Weighbridge</span>
                  </NavLink>
                )}
              </div>
            </div>
          )}

          {showSecurityGroup && (
            <div>
              <div className="nav-group-label">Security &amp; Access</div>
              <div className="nav-group">
                {canSee('/vms') && (
                  <NavLink to="/vms" className={navClass}>
                    <Fingerprint size={16} />
                    <span>Visitor &amp; Gate Pass</span>
                  </NavLink>
                )}
                {canSee('/security') && (
                  <NavLink to="/security" className={navClass}>
                    <ShieldAlert size={16} />
                    <span>Security &amp; Plant Status</span>
                    {stopWorkCount > 0 && <span className="nav-pill alert">{stopWorkCount}</span>}
                  </NavLink>
                )}
              </div>
            </div>
          )}
        </nav>

        <div className="sidebar-footer" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="avatar">{roleProfile.shortLabel}</div>
            <div>
              <div className="sidebar-user-name">{roleProfile.userName}</div>
              <div className="sidebar-user-role">
                {roleProfile.allowedRoutes.length} of 5 modules visible
              </div>
            </div>
          </div>
          <select
            className="site-select"
            style={{ width: '100%', background: '#1e293b', color: '#f8fafc', borderColor: '#334155' }}
            value={roleProfile.role}
            onChange={(e) => handleRoleChange(e.target.value as UserRole)}
            aria-label="Switch user role dashboard"
          >
            {ROLE_PROFILES.map((r) => (
              <option key={r.role} value={r.role}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </aside>

      <div className="console-main">
        <header className="topbar">
          <div className="topbar-left">
            <div className="breadcrumb">
              <span>{roleProfile.label}</span>
              <span>/</span>
              <strong>{pageTitle}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <span className={`status-chip ${connected ? '' : 'standby'}`}>
              <span className="status-dot" />
              {connected ? 'Live Connected' : 'Sample Data Mode'}
            </span>

            <SiteSwitcher siteId={siteId} onChange={setSiteId} />
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Overview siteName={currentSite.name} sitreps={sitreps} />} />
          <Route path="/vms" element={<VmsGate />} />
          <Route
            path="/security"
            element={<SecurityCommand sitreps={sitreps} onToggleSitrep={handleToggleSitrep} />}
          />
          <Route path="/atc" element={<YardAtc sitreps={sitreps} />} />
          <Route path="/weighbridge" element={<Weighbridge />} />
        </Routes>

        <nav className="mobile-tabbar" aria-label="Mobile Navigation">
          {canSee('/') && (
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
              <LayoutDashboard size={18} />
              <span>Home</span>
            </NavLink>
          )}
          {canSee('/atc') && (
            <NavLink to="/atc" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
              <TrafficCone size={18} />
              <span>Queue</span>
            </NavLink>
          )}
          {canSee('/weighbridge') && (
            <NavLink to="/weighbridge" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
              <Scale size={18} />
              <span>Scale</span>
            </NavLink>
          )}
          {canSee('/vms') && (
            <NavLink to="/vms" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
              <Fingerprint size={18} />
              <span>Gate</span>
            </NavLink>
          )}
          {canSee('/security') && (
            <NavLink to="/security" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
              <ShieldAlert size={18} />
              <span>Security</span>
            </NavLink>
          )}
        </nav>
      </div>
    </div>
  )
}
