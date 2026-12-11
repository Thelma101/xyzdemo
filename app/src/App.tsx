import { useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Fingerprint,
  ShieldAlert,
  TrafficCone,
  Scale,
  Building2,
} from 'lucide-react'
import { ROLE_PROFILES, useAuth } from './auth/AuthContext'
import { useSitrepSocket } from './hooks/useSitrepSocket'
import { initialAtcQueue, initialSitreps, sites, type DepartmentSitrep } from './data'
import type { SiteId, UserRole } from './types'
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

  return (
    <div className="console-shell">
      <aside className="sidebar">
        <Link to="/" className="sidebar-brand">
          <div className="brand-mark">OS</div>
          <div className="sidebar-brand-text">
            <h1>Operations Console</h1>
            <p>Logistics, Gate &amp; Security</p>
          </div>
        </Link>

        <nav className="sidebar-nav" aria-label="Primary">
          <div>
            <div className="nav-group-label">Operations</div>
            <div className="nav-group">
              <NavLink to="/" end className={navClass}>
                <LayoutDashboard size={16} />
                <span>Command Overview</span>
              </NavLink>
              <NavLink to="/atc" className={navClass}>
                <TrafficCone size={16} />
                <span>Truck Queue &amp; Dispatch</span>
                <span className="nav-pill">{initialAtcQueue.length}</span>
              </NavLink>
              <NavLink to="/weighbridge" className={navClass}>
                <Scale size={16} />
                <span>Weighbridge</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="nav-group-label">Security &amp; Access</div>
            <div className="nav-group">
              <NavLink to="/vms" className={navClass}>
                <Fingerprint size={16} />
                <span>Visitor &amp; Gate Pass</span>
              </NavLink>
              <NavLink to="/security" className={navClass}>
                <ShieldAlert size={16} />
                <span>Security &amp; Plant Status</span>
                {stopWorkCount > 0 && <span className="nav-pill alert">{stopWorkCount}</span>}
              </NavLink>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="avatar">{roleProfile.shortLabel}</div>
            <div>
              <div className="sidebar-user-name">{roleProfile.userName}</div>
              <div className="sidebar-user-role">Switch Dashboard View</div>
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

            <Building2 size={15} color="#64748b" />
            <select
              className="site-select"
              value={siteId}
              onChange={(e) => setSiteId(e.target.value as SiteId)}
              aria-label="Select facility site"
            >
              {sites.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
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
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
            <LayoutDashboard size={18} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/atc" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
            <TrafficCone size={18} />
            <span>Queue</span>
          </NavLink>
          <NavLink to="/weighbridge" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
            <Scale size={18} />
            <span>Scale</span>
          </NavLink>
          <NavLink to="/vms" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
            <Fingerprint size={18} />
            <span>Gate</span>
          </NavLink>
          <NavLink to="/security" className={({ isActive }) => (isActive ? 'tab-item active' : 'tab-item')}>
            <ShieldAlert size={18} />
            <span>Security</span>
          </NavLink>
        </nav>
      </div>
    </div>
  )
}
