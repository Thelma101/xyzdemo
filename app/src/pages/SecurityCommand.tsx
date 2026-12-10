import { useState } from 'react'
import { dutyPosts, fenceSectors, guardAudits, type DepartmentSitrep } from '../data'
import { AlertTriangle, Camera, ShieldCheck, Users } from 'lucide-react'

interface Props {
  sitreps: DepartmentSitrep[]
  onToggleSitrep: (id: string, reason?: string) => void
}

export default function SecurityCommand({ sitreps, onToggleSitrep }: Props) {
  const [breachSector, setBreachSector] = useState<string | null>(null)
  const [reason, setReason] = useState('Conveyor Breakdown')

  const activeSector = fenceSectors.find((s) => s.id === breachSector)

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Module 2 · Security Audit, SITREP &amp; Perimeter</h2>
          <p className="panel-sub">
            Segregated guard payroll reconciliation, Floor Stop-Work sync (&lt;5s), and fence-tripping PTZ command
          </p>
        </div>
      </div>

      <div className="split" style={{ marginBottom: '1.25rem' }}>
        <section className="panel panel-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 className="panel-title" style={{ margin: 0 }}>
              Departmental SITREP Console
            </h3>
            <select
              className="select"
              style={{ width: 'auto', padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              aria-label="Stop work reason"
            >
              <option>Conveyor Breakdown</option>
              <option>Storage Full</option>
              <option>Power/Utility Issue</option>
              <option>Scheduled Maintenance</option>
            </select>
          </div>
          <p className="panel-sub" style={{ marginBottom: '0.85rem' }}>
            Toggling STOP WORK broadcasts via WebSocket to Gate Security and pauses GREEN truck clearances.
          </p>
          <div className="list">
            {sitreps.map((d) => (
              <div
                key={d.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 0',
                  borderTop: '1px solid var(--line)',
                }}
              >
                <div>
                  <strong>{d.name}</strong>
                  <div className="muted" style={{ fontSize: '0.8rem' }}>
                    {d.productLine}
                    {d.status === 'STOP_WORK' && d.reason ? ` · ${d.reason}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${d.status === 'STOP_WORK' ? 'btn-danger' : 'btn-primary'}`}
                  onClick={() => onToggleSitrep(d.id, reason)}
                >
                  {d.status === 'STOP_WORK' ? 'STOP WORK (Resume)' : 'OPERATIONAL (Stop)'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 className="panel-title">Fence-Tripping Perimeter Command</h3>
                <p className="panel-sub">Click any sector to simulate sensor trip → ONVIF PTZ camera slew</p>
              </div>
              {breachSector && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setBreachSector(null)}>
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="map-wrap" style={{ minHeight: 230 }}>
            <div className="map-grid" />
            {fenceSectors.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`sector-btn ${breachSector === s.id ? 'breach' : ''}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                onClick={() => setBreachSector(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          {activeSector && (
            <div className="panel-pad">
              <div className="alert-box" style={{ marginTop: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertTriangle size={16} color="#c23b2e" />
                  <strong>INTRUSION ALERT · {activeSector.label}</strong>
                </div>
                <p className="panel-sub" style={{ marginTop: 4 }}>
                  MQTT <code>perimeter/{activeSector.id.toLowerCase()}/tripped</code> received · ONVIF command
                  sent to <strong>{activeSector.camera}</strong> (slew complete in 3.8s).
                </p>
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="split">
        <section className="panel">
          <div className="panel-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Users size={18} color="#1f7a4d" />
              <h3 className="panel-title" style={{ margin: 0 }}>
                Security Vendor Headcount Reconciliation
              </h3>
            </div>
            <p className="panel-sub" style={{ marginTop: 4 }}>
              Isolated <code>security_personnel</code> biometric DB vs. vendor invoices
            </p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>Billed</th>
                  <th>Verified</th>
                  <th>Variance</th>
                  <th>Overbill / Mo</th>
                </tr>
              </thead>
              <tbody>
                {guardAudits.map((g) => (
                  <tr key={g.vendor}>
                    <td>
                      <strong>{g.vendor}</strong>
                      <div className="muted" style={{ fontSize: '0.78rem' }}>
                        {g.zone}
                      </div>
                    </td>
                    <td className="mono">{g.contracted}</td>
                    <td className="mono">{g.verified}</td>
                    <td className="mono neg">{g.variancePct}%</td>
                    <td className="mono neg">₦{g.monthlyOverbillNgn.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <div className="panel-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={18} color="#1f7a4d" />
              <h3 className="panel-title" style={{ margin: 0 }}>
                Duty-Post Patrol Check-Ins (NFC + GPS)
              </h3>
            </div>
            <p className="panel-sub" style={{ marginTop: 4 }}>
              Missed check-in &gt; 10 min triggers POST_UNATTENDED
            </p>
          </div>
          <div className="list">
            {dutyPosts.map((p) => (
              <div key={p.id} className="row" style={{ cursor: 'default' }}>
                <Camera size={16} color={p.status === 'ACTIVE' ? '#1f7a4d' : '#c23b2e'} />
                <div>
                  <strong>{p.name}</strong>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>
                    {p.guard} · {p.method} · {p.lastCheck}
                  </div>
                </div>
                <span className={`badge ${p.status === 'ACTIVE' ? 'delivered' : 'critical'}`}>{p.status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
