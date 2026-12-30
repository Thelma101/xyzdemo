import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Fingerprint,
  ShieldAlert,
  TrafficCone,
  Scale,
} from 'lucide-react'
import { useAuth } from './auth/AuthContext'
import { liveApi } from './api/services'
import { facilityCode } from './api/mappers'
import { useOpsData } from './hooks/useOpsData'
import { sites } from './data'
import SiteSwitcher from './components/SiteSwitcher'
import Login from './pages/Login'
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

function reasonCode(reason?: string) {
  if (!reason) return 'CONVEYOR_BREAKDOWN'
  if (reason.toLowerCase().includes('storage')) return 'STORAGE_FULL'
  if (reason.toLowerCase().includes('power')) return 'POWER_UTILITY'
  if (reason.toLowerCase().includes('maintenance')) return 'SCHEDULED_MAINTENANCE'
  return 'CONVEYOR_BREAKDOWN'
}

export default function App() {
  const { ready, token, roleProfile, user, siteId, setSiteId, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const ops = useOpsData(token, siteId)

  if (!ready) {
    return (
      <div className="login-shell">
        <p className="page-sub">Loading console…</p>
      </div>
    )
  }

  if (!token) return <Login />

  const currentSite = sites.find((s) => s.id === siteId) ?? sites[0]
  const stopWorkCount = ops.sitreps.filter((s) => s.status === 'STOP_WORK').length
  const pageTitle = routeTitles[location.pathname] ?? 'Command Overview'
  const canSee = (path: string) => roleProfile.allowedRoutes.includes(path)

  async function handleToggleSitrep(id: string, reason?: string) {
    const line = ops.sitreps.find((d) => d.id === id)
    if (!line || !token) return
    const nextStatus = line.status === 'OPERATIONAL' ? 'STOP_WORK' : 'OPERATIONAL'
    try {
      await liveApi.updateSitrep(token, {
        departmentName: line.name,
        status: nextStatus,
        reasonCode: nextStatus === 'STOP_WORK' ? reasonCode(reason) : undefined,
        estimatedResumeAt:
          nextStatus === 'STOP_WORK' ? new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString() : undefined,
        updatedBy: user.name,
        facilityCode: facilityCode(siteId),
      })
      await ops.refresh()
    } catch {
      await ops.refresh()
    }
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
                    <span className="nav-pill">{ops.queue.length}</span>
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
              <div className="sidebar-user-role">{roleProfile.label}</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              logout()
              navigate('/')
            }}
          >
            Sign out
          </button>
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
            <span className={`status-chip ${ops.live ? '' : 'standby'}`}>
              <span className="status-dot" />
              {ops.live ? 'Live Data' : 'Sample Data Mode'}
            </span>

            <SiteSwitcher siteId={siteId} onChange={setSiteId} />
          </div>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              canSee('/') ? (
                <Overview
                  siteName={currentSite.name}
                  sitreps={ops.sitreps}
                  queue={ops.queue}
                  readings={ops.readings}
                  guards={ops.guards}
                />
              ) : (
                <NavigateHome to={roleProfile.homeRoute} />
              )
            }
          />
          <Route
            path="/vms"
            element={
              canSee('/vms') ? (
                <VmsGate visitors={ops.visitors} onRefresh={ops.refresh} />
              ) : (
                <NavigateHome to={roleProfile.homeRoute} />
              )
            }
          />
          <Route
            path="/security"
            element={
              canSee('/security') ? (
                <SecurityCommand
                  sitreps={ops.sitreps}
                  onToggleSitrep={handleToggleSitrep}
                  guards={ops.guards}
                  posts={ops.posts}
                  fence={ops.fence}
                  onRefresh={ops.refresh}
                />
              ) : (
                <NavigateHome to={roleProfile.homeRoute} />
              )
            }
          />
          <Route
            path="/atc"
            element={
              canSee('/atc') ? (
                <YardAtc sitreps={ops.sitreps} queue={ops.queue} />
              ) : (
                <NavigateHome to={roleProfile.homeRoute} />
              )
            }
          />
          <Route
            path="/weighbridge"
            element={
              canSee('/weighbridge') ? (
                <Weighbridge readings={ops.readings} onRefresh={ops.refresh} />
              ) : (
                <NavigateHome to={roleProfile.homeRoute} />
              )
            }
          />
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

function NavigateHome({ to }: { to: string }) {
  const navigate = useNavigate()
  return (
    <main className="page">
      <div className="panel panel-pad">
        <h2 className="page-title">You don’t have access to this area</h2>
        <p className="page-sub">Your role does not include this module.</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate(to)}>
          Go to your dashboard
        </button>
      </div>
    </main>
  )
}
