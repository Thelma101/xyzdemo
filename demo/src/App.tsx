import { Link, NavLink, Route, Routes } from 'react-router-dom'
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
          <Link to="/">
            <div className="brand-mark">XL</div>
            <div>
              <h1>xyzgreenlunardemo</h1>
              <p>Trip control for oil &amp; building materials</p>
            </div>
          </Link>
        </div>
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Today
          </NavLink>
          <NavLink to="/trips/TRP-2408" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Held load
          </NavLink>
          <NavLink to="/port" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Port
          </NavLink>
          <NavLink to="/field" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Field
          </NavLink>
        </nav>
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
