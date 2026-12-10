import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { initialSitreps, sites, type DepartmentSitrep, type SiteId } from './data'
import Overview from './pages/Overview'
import VmsGate from './pages/VmsGate'
import SecurityCommand from './pages/SecurityCommand'
import YardAtc from './pages/YardAtc'
import Weighbridge from './pages/Weighbridge'

export default function App() {
  const [siteId, setSiteId] = useState<SiteId>('lagos')
  const [sitreps, setSitreps] = useState<DepartmentSitrep[]>(initialSitreps)

  const currentSite = sites.find((s) => s.id === siteId) ?? sites[0]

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

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <Link to="/">
            <div className="brand-mark">XL</div>
            <div>
              <h1>xyzgreenlunardemo</h1>
              <p>IIL-PSP · Logistics, Yard ATC &amp; Security</p>
            </div>
          </Link>
        </div>

        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Overview
          </NavLink>
          <NavLink to="/vms" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            VMS Gate
          </NavLink>
          <NavLink to="/security" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Security &amp; SITREP
          </NavLink>
          <NavLink to="/atc" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Yard ATC
          </NavLink>
          <NavLink to="/weighbridge" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Weighbridge
          </NavLink>
        </nav>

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
    </div>
  )
}
