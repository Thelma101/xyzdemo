import { NavLink, Route, Routes } from 'react-router-dom'
import Overview from './pages/Overview'
import Dashboard from './pages/Dashboard'
import TripDetail from './pages/TripDetail'
import PortSecurity from './pages/PortSecurity'
import FieldFlow from './pages/FieldFlow'

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">X</div>
          <div>
            <h1>XYZ Trip Control</h1>
            <p>Chain of custody for oil &amp; building materials</p>
          </div>
        </div>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Pitch
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Command center
          </NavLink>
          <NavLink to="/trips/TRP-2408" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Live trip
          </NavLink>
          <NavLink to="/port" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Port &amp; theft
          </NavLink>
          <NavLink to="/field" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Field app
          </NavLink>
        </nav>
        <span className="demo-pill">Client demo</span>
      </header>

      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/trips/:id" element={<TripDetail />} />
        <Route path="/port" element={<PortSecurity />} />
        <Route path="/field" element={<FieldFlow />} />
      </Routes>
    </div>
  )
}
