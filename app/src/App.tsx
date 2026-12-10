import { NavLink, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import { useSitrepSocket } from './hooks/useSitrepSocket'
import type { SiteId } from './types'

const siteLabels: Record<SiteId, string> = {
  lagos: 'Lagos Processing Complex',
  okiiri: 'Okiiri Staging Yard',
  ibadan1: 'Ibadan Depot 1',
  ibadan2: 'Ibadan Depot 2',
  crossriver: 'Cross River Plantations',
}

function ModuleStub({ title, endpoint }: { title: string; endpoint: string }) {
  return (
    <section style={{ padding: '1.5rem', maxWidth: 960, margin: '0 auto' }}>
      <h2 style={{ margin: '0 0 0.5rem' }}>{title}</h2>
      <p style={{ color: '#5c6f66', margin: 0 }}>
        Production module wired to <code>{endpoint}</code>. Connect <code>VITE_API_BASE_URL</code> in{' '}
        <code>.env</code> to stream live backend data.
      </p>
    </section>
  )
}

export default function App() {
  const { siteId, setSiteId, user } = useAuth()
  const { connected } = useSitrepSocket(siteId)

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: '#14201a', minHeight: '100vh' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '0.85rem 1.5rem',
          borderBottom: '1px solid #d5e3db',
          background: '#fff',
        }}
      >
        <div>
          <strong>IIL-PSP Production</strong>
          <div style={{ fontSize: 12, color: '#5c6f66' }}>
            {user.role} · WS: {connected ? 'Connected' : 'Standby'}
          </div>
        </div>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <NavLink to="/vms">VMS Gate</NavLink>
          <NavLink to="/security">Security &amp; SITREP</NavLink>
          <NavLink to="/atc">Yard ATC</NavLink>
          <NavLink to="/weighbridge">Weighbridge</NavLink>
        </nav>
        <select
          value={siteId}
          onChange={(e) => setSiteId(e.target.value as SiteId)}
          aria-label="Select site"
          style={{ padding: '0.4rem 0.65rem', borderRadius: 8, border: '1px solid #d5e3db' }}
        >
          {Object.entries(siteLabels).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </header>

      <Routes>
        <Route path="/" element={<ModuleStub title="IIL-PSP Overview" endpoint="/api/v1/health" />} />
        <Route path="/vms" element={<ModuleStub title="Module 1 · VMS & Biometric Gate" endpoint="/api/v1/vms/*" />} />
        <Route
          path="/security"
          element={<ModuleStub title="Module 2 · Guard Audit, SITREP & Fence-Tripping" endpoint="/api/v1/security/* & /api/v1/sitrep/*" />}
        />
        <Route path="/atc" element={<ModuleStub title="Module 3 · Yard ATC & MD Algorithm" endpoint="/api/v1/atc/*" />} />
        <Route
          path="/weighbridge"
          element={<ModuleStub title="Module 4 · Automated Weighbridge IoT" endpoint="/api/v1/weighbridge/readings" />}
        />
      </Routes>
    </div>
  )
}
