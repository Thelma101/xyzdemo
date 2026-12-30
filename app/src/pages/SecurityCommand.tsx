import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { liveApi } from '../api/services'
import {
  type DepartmentSitrep,
  type DutyPost,
  type FenceSector,
  type GuardVendorAudit,
} from '../data'
import { AlertTriangle, Camera, ShieldCheck, Users } from 'lucide-react'

interface Props {
  sitreps: DepartmentSitrep[]
  onToggleSitrep: (id: string, reason?: string) => void
  guards: GuardVendorAudit[]
  posts: DutyPost[]
  fence: FenceSector[]
  onRefresh: () => Promise<void>
}

export default function SecurityCommand({
  sitreps,
  onToggleSitrep,
  guards,
  posts,
  fence,
  onRefresh,
}: Props) {
  const { token } = useAuth()
  const [breachedIds, setBreachedIds] = useState<string[]>([])
  const [reason, setReason] = useState('Conveyor Breakdown')

  async function toggleSector(id: string) {
    setBreachedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    )
    if (token && id.startsWith('LAGOS-')) {
      try {
        await liveApi.demoBreach(token, id)
        await onRefresh()
      } catch {
        // Keep the local preview if the live demo action is unavailable.
      }
    }
  }

  const shownAlerts = fence.filter((s) => breachedIds.includes(s.id))

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Security &amp; Plant Status</h2>
          <p className="page-sub">
            Plant line Stop-Work controls, perimeter fence alerts with auto-zoom CCTV, and guard attendance audits
          </p>
        </div>
      </div>

      <div className="split">
        <section className="panel panel-pad">
          <div className="panel-head">
            <div>
              <h3 className="panel-title">Plant Line Status (Floor Supervisor)</h3>
              <p className="panel-sub">
                Pausing a line instantly notifies Gate Security and holds incoming trucks at Okiiri
              </p>
            </div>
            <select
              className="site-select"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              aria-label="Stop work reason"
            >
              <option>Conveyor Breakdown</option>
              <option>Storage Full</option>
              <option>Power / Utility Issue</option>
              <option>Scheduled Maintenance</option>
            </select>
          </div>

          <div className="sitrep-list">
            {sitreps.map((d) => (
              <div key={d.id} className="sitrep-row">
                <div>
                  <strong>{d.name}</strong>
                  <span>
                    {d.productLine}
                    {d.status === 'STOP_WORK' && d.reason ? ` · ${d.reason}` : ''}
                  </span>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${d.status === 'STOP_WORK' ? 'btn-danger' : 'btn-primary'}`}
                  onClick={() => onToggleSitrep(d.id, reason)}
                >
                  {d.status === 'STOP_WORK' ? 'STOP WORK (Resume)' : 'RUNNING (Pause)'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel panel-pad">
          <div className="panel-head">
            <div>
              <h3 className="panel-title">Perimeter Fence Alerts</h3>
              <p className="panel-sub">
                Click one or more fence zones to preview simultaneous alerts and auto-zoom CCTV
              </p>
            </div>
            {breachedIds.length > 0 && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setBreachedIds([])}
              >
                Clear All ({breachedIds.length})
              </button>
            )}
          </div>

          <div className="port-grid" style={{ marginBottom: 12 }}>
            {fence.map((s) => {
              const isBreach = breachedIds.includes(s.id)
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`sector-btn ${isBreach ? 'breach' : ''}`}
                  onClick={() => toggleSector(s.id)}
                >
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{s.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--subtle)', marginTop: 2 }}>
                    Camera: {s.camera}
                  </div>
                </button>
              )
            })}
          </div>

          {shownAlerts.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {shownAlerts.map((sector) => (
                <div key={sector.id} className="alert-box">
                  <AlertTriangle size={16} />
                  <span>
                    <strong>Fence Alert · {sector.label}:</strong> Sensor triggered · Auto-zooming{' '}
                    <strong>{sector.camera}</strong> onto breach zone (target &lt;10s).
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="split">
        <section className="panel">
          <div className="panel-pad" style={{ paddingBottom: 10 }}>
            <h3 className="panel-title">
              <Users size={16} color="#059669" /> Guard Attendance vs. Vendor Bill
            </h3>
            <p className="panel-sub">
              Independent biometric shift records compared against monthly security vendor invoices
            </p>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Security Vendor</th>
                  <th>Billed</th>
                  <th>Verified</th>
                  <th>Gap</th>
                  <th>Est. Overbill / Mo</th>
                </tr>
              </thead>
              <tbody>
                {guards.map((g) => (
                  <tr key={g.vendor}>
                    <td>
                      <strong>{g.vendor}</strong>
                      <div style={{ fontSize: 12, color: 'var(--subtle)' }}>{g.zone}</div>
                    </td>
                    <td className="mono">{g.contracted}</td>
                    <td className="mono">{g.verified}</td>
                    <td>
                      <span className="badge flagged">{g.variancePct}%</span>
                    </td>
                    <td className="mono">₦{g.monthlyOverbillNgn.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel panel-pad">
          <div className="panel-head">
            <div>
              <h3 className="panel-title">
                <ShieldCheck size={16} color="#059669" /> Guard Patrol Check-Ins
              </h3>
              <p className="panel-sub">
                Guards tap in at their post; missed check-in &gt; 10 min flags Post Unattended
              </p>
            </div>
          </div>
          <div className="sitrep-list">
            {posts.map((p) => (
              <div key={p.id} className="sitrep-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Camera size={15} color={p.status === 'ACTIVE' ? '#059669' : '#dc2626'} />
                  <div>
                    <strong>{p.name}</strong>
                    <span>
                      {p.guard} · {p.lastCheck}
                    </span>
                  </div>
                </div>
                <span className={`badge ${p.status === 'ACTIVE' ? 'delivered' : 'flagged'}`}>
                  {p.status === 'ACTIVE' ? 'ON DUTY' : 'POST UNATTENDED'}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
