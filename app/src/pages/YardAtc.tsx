import { useEffect, useState } from 'react'
import { type AtcTruck, type DepartmentSitrep } from '../data'
import { AlertTriangle, RefreshCw, SlidersHorizontal, Split } from 'lucide-react'

interface Props {
  sitreps: DepartmentSitrep[]
  queue: AtcTruck[]
}

export default function YardAtc({ sitreps, queue: liveQueue }: Props) {
  const [queue, setQueue] = useState<AtcTruck[]>(liveQueue)

  useEffect(() => {
    setQueue(liveQueue)
    setReordered(false)
  }, [liveQueue])
  const [spotWeight, setSpotWeight] = useState(80)
  const [contractWeight, setContractWeight] = useState(60)
  const [depotWeight, setDepotWeight] = useState(20)
  const [graceMin, setGraceMin] = useState(15)
  const [diversionNote, setDiversionNote] = useState<string | null>(null)
  const [reordered, setReordered] = useState(false)

  const stopWorkActive = sitreps.some((s) => s.status === 'STOP_WORK')

  function simulateDelayReorder() {
    setQueue((prev) => {
      const delayed = prev.find((t) => t.id === 'ATC-02')
      const ready = prev.find((t) => t.id === 'ATC-03')
      if (!delayed || !ready) return prev
      const rest = prev.filter((t) => t.id !== 'ATC-02' && t.id !== 'ATC-03')
      const updatedReady: AtcTruck = {
        ...ready,
        light: stopWorkActive ? 'AMBER' : 'GREEN',
        location: 'Promoted → Gate Buffer Lane',
        promoted: true,
      }
      const updatedDelayed: AtcTruck = {
        ...delayed,
        light: 'RED',
        location: 'Running Late (Re-queued fairly)',
        delayed: true,
      }
      return [rest[0], updatedReady, updatedDelayed, ...rest.slice(1)]
    })
    setReordered(true)
  }

  function resetQueue() {
    setQueue(liveQueue)
    setReordered(false)
  }

  function issueDiversion() {
    setDiversionNote(
      'Shipment CON-209 split: 2 trailers sent to Ibadan Depot 1 · 8 trailers to Lagos Factory. Route SMS sent to drivers.'
    )
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Truck Queue &amp; Dispatch</h2>
          <p className="page-sub">
            Off-site staging at Okiiri, Green/Amber/Red gate clearances, automatic late-truck reordering, and shipment splits
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={simulateDelayReorder}
            disabled={reordered}
          >
            <RefreshCw size={14} /> Preview Late Truck Reorder
          </button>
          {reordered && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetQueue}>
              Reset
            </button>
          )}
        </div>
      </div>

      {stopWorkActive && (
        <div className="alert-box">
          <AlertTriangle size={16} />
          <span>
            <strong>Plant Line Paused:</strong> A factory line is on Stop Work. New GREEN gate
            clearances for affected products are automatically paused.
          </span>
        </div>
      )}

      <div className="split">
        <section className="panel panel-pad">
          <div className="panel-head">
            <div>
              <h3 className="panel-title">
                <SlidersHorizontal size={16} color="#059669" /> Truck Priority Settings
              </h3>
              <p className="panel-sub">
                Adjust supplier priority and the late grace window without developer changes
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 12, fontSize: 13 }}>
            <label>
              Spot Supplier Priority: <strong className="mono">{spotWeight} pts</strong>
              <input
                type="range"
                min={0}
                max={100}
                value={spotWeight}
                onChange={(e) => setSpotWeight(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              Contract Supplier Priority: <strong className="mono">{contractWeight} pts</strong>
              <input
                type="range"
                min={0}
                max={100}
                value={contractWeight}
                onChange={(e) => setContractWeight(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              Internal Depot Priority: <strong className="mono">{depotWeight} pts</strong>
              <input
                type="range"
                min={0}
                max={100}
                value={depotWeight}
                onChange={(e) => setDepotWeight(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>Late Grace Window (minutes before auto-reorder)</span>
              <input
                type="number"
                className="input"
                style={{ width: 84 }}
                value={graceMin}
                onChange={(e) => setGraceMin(Number(e.target.value))}
              />
            </label>
          </div>
        </section>

        <section className="panel panel-pad">
          <div className="panel-head">
            <div>
              <h3 className="panel-title">
                <Split size={16} color="#059669" /> Multi-Depot Shipment Split
              </h3>
              <p className="panel-sub">
                Split a multi-trailer delivery between Lagos Factory and Ibadan Depots with driver SMS updates
              </p>
            </div>
          </div>
          <div className="soft-card" style={{ marginBottom: 12 }}>
            <strong>Shipment CON-209 · 10 Trailers (Shea Butter &amp; PKC)</strong>
            <div style={{ fontSize: 12, color: 'var(--subtle)', marginTop: 4 }}>
              Origin: Cross River Plantations → Default: Lagos Processing Complex
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={issueDiversion}>
            Split: 2 → Ibadan Depot 1 · 8 → Lagos
          </button>
          {diversionNote && (
            <div className="ok-box" style={{ marginTop: 12 }}>
              <span>{diversionNote}</span>
            </div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-pad" style={{ paddingBottom: 10 }}>
          <h3 className="panel-title">Live Truck Queue (Auto-Refreshes Every 30s)</h3>
          <p className="panel-sub">
            GREEN = Enter Gate &amp; Weighbridge · AMBER = Gate Buffer · RED = Hold at Okiiri Staging
          </p>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Signal</th>
                <th>Truck / Driver</th>
                <th>Cargo</th>
                <th>Supplier Type</th>
                <th>Booked Slot</th>
                <th>Status / Location</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((t) => (
                <tr key={t.id}>
                  <td>
                    <span className={`light-pill ${stopWorkActive && t.light === 'GREEN' ? 'AMBER' : t.light}`}>
                      {stopWorkActive && t.light === 'GREEN' ? 'PAUSED' : t.light}
                    </span>
                  </td>
                  <td>
                    <strong className="mono">{t.plate}</strong>
                    <div style={{ fontSize: 12, color: 'var(--subtle)' }}>{t.driver}</div>
                  </td>
                  <td>{t.product}</td>
                  <td>{t.tier.replace(/_/g, ' ')}</td>
                  <td className="mono">{t.slotTime}</td>
                  <td>
                    {t.location}
                    {t.promoted && (
                      <span className="badge delivered" style={{ marginLeft: 8 }}>
                        Promoted
                      </span>
                    )}
                    {t.delayed && (
                      <span className="badge flagged" style={{ marginLeft: 8 }}>
                        Late &gt; {graceMin}m
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
