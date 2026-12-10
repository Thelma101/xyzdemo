import { Link } from 'react-router-dom'
import { ArrowRight, Fingerprint, ShieldAlert, TrafficCone, Scale } from 'lucide-react'
import type { DepartmentSitrep } from '../data'

interface Props {
  siteName: string
  sitreps: DepartmentSitrep[]
}

const modules = [
  {
    to: '/vms',
    icon: Fingerprint,
    tag: 'Module 1',
    title: 'VMS & Biometric Gate',
    text: 'Online slot pre-registration, NIMC NIN live facial match, and <2s local biometric fast-track for repeat contractors.',
  },
  {
    to: '/security',
    icon: ShieldAlert,
    tag: 'Module 2',
    title: 'Guard Audit, SITREP & Perimeter',
    text: 'Segregated guard attendance vs. vendor invoices, Floor Stop-Work toggles, and <10s fence-tripping PTZ camera slew.',
  },
  {
    to: '/atc',
    icon: TrafficCone,
    tag: 'Module 3',
    title: 'Yard ATC & MD Algorithm',
    text: 'Off-site staging (Okiiri), Red/Amber/Green clearances, 30s timing auto-reordering, and multi-depot consignment splits.',
  },
  {
    to: '/weighbridge',
    icon: Scale,
    tag: 'Module 4',
    title: 'Automated Weighbridge IoT',
    text: 'RS232/Modbus 5Hz scale capture, HMAC-SHA256 weight lock, ANPR snapshot, offline SQLite queue, and ±0.5% variance audit.',
  },
]

export default function Overview({ siteName, sitreps }: Props) {
  const stopCount = sitreps.filter((s) => s.status === 'STOP_WORK').length

  return (
    <main className="page">
      <section className="hero-panel">
        <div>
          <h2 className="display">
            One platform. <em>Zero blind spots.</em>
          </h2>
          <p className="lede">
            Integrated Industrial Logistics, Yard ATC &amp; Perimeter Security (IIL-PSP) for{' '}
            <strong>{siteName}</strong> — covering palm/cooking oil, shea butter, grains, noodles,
            seasoning cubes, and PKC exports.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/atc">
              Open Yard ATC <ArrowRight size={16} />
            </Link>
            <Link className="btn btn-ghost" to="/vms">
              Launch VMS Gate
            </Link>
          </div>
        </div>

        <aside className="panel panel-pad">
          <p className="panel-title">Live Enterprise Health</p>
          <ul style={{ margin: '0.8rem 0 0', paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.8 }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>Weighbridge:</strong> 100% auto-captured · 0 manual edits
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Public Road Queue:</strong> −92% via Okiiri staging
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Guard Audit:</strong> 160 / 200 billed guards verified
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Floor SITREP:</strong>{' '}
              {stopCount === 0 ? 'All lines OPERATIONAL' : `${stopCount} line(s) on STOP WORK`}
            </li>
          </ul>
        </aside>
      </section>

      <div className="kpi-grid">
        <div className="kpi">
          <div className="label">Gate Clearance (Repeat)</div>
          <div className="value mono">1.2s</div>
          <div className="hint">Local pgvector cache (&lt;2s target)</div>
        </div>
        <div className="kpi">
          <div className="label">Bay Turnaround</div>
          <div className="value mono">+28%</div>
          <div className="hint">Dynamic timing reordering</div>
        </div>
        <div className="kpi">
          <div className="label">Guard Overbilling Caught</div>
          <div className="value mono">₦4.8M</div>
          <div className="hint">Monthly vendor invoice gap</div>
        </div>
        <div className="kpi">
          <div className="label">Fence Breach Response</div>
          <div className="value mono">4.2s</div>
          <div className="hint">Sensor → Map + ONVIF PTZ</div>
        </div>
      </div>

      <div className="port-grid">
        {modules.map(({ to, icon: Icon, tag, title, text }) => (
          <Link key={to} to={to} className="panel panel-pad" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Icon size={20} color="#1f7a4d" />
              <span className="badge delivered">{tag}</span>
            </div>
            <h3 className="panel-title">{title}</h3>
            <p className="panel-sub">{text}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
