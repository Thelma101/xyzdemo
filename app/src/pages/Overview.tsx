import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Fingerprint,
  Scale,
  ShieldAlert,
  TrafficCone,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import {
  guardAudits,
  initialAtcQueue,
  initialWeighReadings,
  type DepartmentSitrep,
} from '../data'

interface Props {
  siteName: string
  sitreps: DepartmentSitrep[]
}

export default function Overview({ siteName, sitreps }: Props) {
  const { roleProfile } = useAuth()
  const stopCount = sitreps.filter((s) => s.status === 'STOP_WORK').length
  const greenTrucks = initialAtcQueue.filter((t) => t.light === 'GREEN').length
  const totalBilled = guardAudits.reduce((sum, g) => sum + g.contracted, 0)
  const totalVerified = guardAudits.reduce((sum, g) => sum + g.verified, 0)
  const varianceFlags = initialWeighReadings.filter((w) => Math.abs(w.variancePct) > 0.5).length

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Command Overview · {siteName}</h2>
          <p className="page-sub">
            Viewing as <strong>{roleProfile.label}</strong> — {roleProfile.summary}
          </p>
        </div>
        <div className="header-actions">
          <Link className="btn btn-ghost" to="/vms">
            <Fingerprint size={15} /> Register Visitor
          </Link>
          <Link className="btn btn-primary" to="/atc">
            <TrafficCone size={15} /> Open Truck Queue
          </Link>
        </div>
      </div>

      {stopCount > 0 && (
        <div className="alert-box">
          <AlertTriangle size={16} />
          <span>
            <strong>{stopCount} plant line(s) currently paused (Stop Work).</strong> New truck
            clearances for affected product lines are held at Okiiri staging automatically.
          </span>
        </div>
      )}

      <div className="kpi-grid">
        <div className="kpi">
          <div className="kpi-top">
            <span className="label">Active Truck Queue</span>
            <TrafficCone size={16} color="#059669" />
          </div>
          <div className="value mono">{initialAtcQueue.length} trucks</div>
          <div className="hint">{greenTrucks} cleared GREEN · Okiiri staging active</div>
        </div>

        <div className="kpi">
          <div className="kpi-top">
            <span className="label">Repeat Gate Check</span>
            <Fingerprint size={16} color="#059669" />
          </div>
          <div className="value mono">&lt; 2s target</div>
          <div className="hint">Saved face profile · Zero repeat NIN fee</div>
        </div>

        <div className="kpi">
          <div className="kpi-top">
            <span className="label">Weighbridge Check</span>
            <Scale size={16} color="#059669" />
          </div>
          <div className="value mono">
            {initialWeighReadings.length - varianceFlags}/{initialWeighReadings.length} matched
          </div>
          <div className="hint">Auto-captured · Tamper-proof digital seal</div>
        </div>

        <div className="kpi">
          <div className="kpi-top">
            <span className="label">Guard Attendance</span>
            <ShieldAlert size={16} color="#d97706" />
          </div>
          <div className="value mono">
            {totalVerified}/{totalBilled}
          </div>
          <div className="hint">{totalBilled - totalVerified} unverified vs. vendor bill</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-col">
          <section className="panel">
            <div className="panel-pad" style={{ paddingBottom: 10 }}>
              <div className="panel-head" style={{ marginBottom: 0 }}>
                <div>
                  <h3 className="panel-title">Live Truck Queue &amp; Gate Clearance</h3>
                  <p className="panel-sub">Green = Enter Gate · Amber = Buffer · Red = Hold at Okiiri</p>
                </div>
                <Link className="link-inline" to="/atc">
                  Manage queue <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Truck Plate</th>
                    <th>Supplier Type</th>
                    <th>Cargo</th>
                    <th>Current Location</th>
                    <th>Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {initialAtcQueue.slice(0, 5).map((truck) => (
                    <tr key={truck.id}>
                      <td>
                        <strong className="mono">{truck.plate}</strong>
                      </td>
                      <td>{truck.tier.replace(/_/g, ' ')}</td>
                      <td>{truck.product}</td>
                      <td>{truck.location}</td>
                      <td>
                        <span className={`light-pill ${truck.light}`}>{truck.light}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel">
            <div className="panel-pad" style={{ paddingBottom: 10 }}>
              <div className="panel-head" style={{ marginBottom: 0 }}>
                <div>
                  <h3 className="panel-title">Recent Weighbridge Tickets</h3>
                  <p className="panel-sub">Automatic scale capture with ±0.5% waybill check</p>
                </div>
                <Link className="link-inline" to="/weighbridge">
                  Full ledger <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Ticket</th>
                    <th>Plate</th>
                    <th>Commodity</th>
                    <th>Cargo Weight (kg)</th>
                    <th>Waybill Diff</th>
                  </tr>
                </thead>
                <tbody>
                  {initialWeighReadings.map((row) => {
                    const flagged = Math.abs(row.variancePct) > 0.5
                    return (
                      <tr key={row.ticketNo}>
                        <td className="mono">{row.ticketNo}</td>
                        <td className="mono">{row.plate}</td>
                        <td>{row.product}</td>
                        <td className="mono">{row.netKg.toLocaleString()}</td>
                        <td>
                          <span className={`badge ${flagged ? 'flagged' : 'delivered'}`}>
                            {row.variancePct > 0 ? `+${row.variancePct}%` : `${row.variancePct}%`}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="dashboard-col">
          <section className="panel panel-pad">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Plant Line Status</h3>
                <p className="panel-sub">Updated by Floor Supervisors · Synced to Gate</p>
              </div>
              <Link className="link-inline" to="/security">
                Control <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="sitrep-list">
              {sitreps.map((d) => (
                <div key={d.id} className="sitrep-row">
                  <div>
                    <strong>{d.name}</strong>
                    <span>{d.productLine}</span>
                  </div>
                  <span
                    className={`badge ${d.status === 'OPERATIONAL' ? 'delivered' : 'flagged'}`}
                  >
                    {d.status === 'OPERATIONAL' ? (
                      <>
                        <CheckCircle2 size={12} /> RUNNING
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={12} /> STOP WORK
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel panel-pad">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Guard Attendance vs. Vendor Bill</h3>
                <p className="panel-sub">Verified shift check-ins compared to billed guards</p>
              </div>
              <Link className="link-inline" to="/security">
                Audit <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="sitrep-list">
              {guardAudits.map((g) => {
                const shortfall = g.contracted - g.verified
                return (
                  <div key={g.vendor} className="sitrep-row">
                    <div>
                      <strong>{g.vendor}</strong>
                      <span>
                        {g.verified} verified of {g.contracted} billed
                      </span>
                    </div>
                    <span className={`badge ${shortfall > 0 ? 'warn' : 'delivered'}`}>
                      {shortfall > 0 ? `-${shortfall} gap` : 'Matched'}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
