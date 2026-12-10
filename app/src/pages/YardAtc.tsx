import { useState } from 'react'
import { initialAtcQueue, type AtcTruck, type DepartmentSitrep } from '../data'
import { AlertTriangle, RefreshCw, SlidersHorizontal, Split } from 'lucide-react'

interface Props {
  sitreps: DepartmentSitrep[]
}

export default function YardAtc({ sitreps }: Props) {
  const [queue, setQueue] = useState<AtcTruck[]>(initialAtcQueue)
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
        location: 'DELAYED_EN_ROUTE (Fair Re-Insert Ready)',
        delayed: true,
      }
      return [rest[0], updatedReady, updatedDelayed, ...rest.slice(1)]
    })
    setReordered(true)
  }

  function resetQueue() {
    setQueue(initialAtcQueue)
    setReordered(false)
  }

  function issueDiversion() {
    setDiversionNote(
      'Consignment CON-209 split: 2 trailers diverted → Ibadan Depot 1 · 8 trailers → Lagos Processing Complex. SMS/App route updates dispatched.'
    )
  }

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Module 3 · Yard ATC &amp; MD Operations Algorithm</h2>
          <p className="panel-sub">
            Aviation-style Red/Amber/Green staging (Okiiri), dynamic timing reordering, and consignment splits
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={simulateDelayReorder}
            disabled={reordered}
          >
            <RefreshCw size={14} /> Simulate Delay &amp; Auto-Reorder
          </button>
          {reordered && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetQueue}>
              Reset
            </button>
          )}
        </div>
      </div>

      {stopWorkActive && (
        <div className="alert-box" style={{ marginTop: 0, marginBottom: '1rem' }}>
          <AlertTriangle size={16} color="#c23b2e" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          <strong>SITREP Sync Active:</strong> A factory department is on <code>STOP_WORK</code>. New GREEN
          gate clearances for affected lines are automatically paused.
        </div>
      )}

      <div className="split" style={{ marginBottom: '1.25rem' }}>
        <section className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <SlidersHorizontal size={18} color="#1f7a4d" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              MD Rule Builder (No-Code Config)
            </h3>
          </div>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            Adjust seasonal sourcing priority weights and slot grace window live.
          </p>
          <div style={{ display: 'grid', gap: '0.7rem', fontSize: '0.88rem' }}>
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
              <span>Slot Grace Window (minutes)</span>
              <input
                type="number"
                className="input"
                style={{ width: 90 }}
                value={graceMin}
                onChange={(e) => setGraceMin(Number(e.target.value))}
              />
            </label>
          </div>
        </section>

        <section className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Split size={18} color="#1f7a4d" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              Multi-Depot Consignment Diversion
            </h3>
          </div>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            Split a 10-trailer consignment between Lagos Factory and Ibadan Depots with instant driver SMS
            rerouting.
          </p>
          <div className="soft-card" style={{ marginBottom: '0.85rem' }}>
            <strong>Consignment CON-209 · 10 Trailers (Shea &amp; PKC)</strong>
            <div className="muted" style={{ fontSize: '0.82rem', marginTop: 4 }}>
              Origin: Cross River Plantations → Default: Lagos Processing Complex
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={issueDiversion}>
            Split: 2 → Ibadan Depot 1 · 8 → Lagos
          </button>
          {diversionNote && (
            <div className="soft-card ok-box" style={{ marginTop: '0.85rem', fontSize: '0.86rem' }}>
              {diversionNote}
            </div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-pad">
          <h3 className="panel-title">Live Yard ATC Queue (30s Evaluation Cycle)</h3>
          <p className="panel-sub">
            GREEN = Cleared for Gate &amp; Weighbridge · AMBER = Gate Buffer · RED = Hold at Okiiri Staging
          </p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Clearance</th>
                <th>Vehicle / Driver</th>
                <th>Product</th>
                <th>Tier</th>
                <th>Slot</th>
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
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {t.driver}
                    </div>
                  </td>
                  <td>{t.product}</td>
                  <td className="mono" style={{ fontSize: '0.8rem' }}>
                    {t.tier}
                  </td>
                  <td className="mono">{t.slotTime}</td>
                  <td>
                    {t.location}
                    {t.promoted && (
                      <span className="badge delivered" style={{ marginLeft: 8 }}>
                        Promoted
                      </span>
                    )}
                    {t.delayed && (
                      <span className="badge critical" style={{ marginLeft: 8 }}>
                        Delayed &gt; {graceMin}m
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
