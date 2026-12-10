import { useState } from 'react'
import { initialWeighReadings, type WeighReading } from '../data'
import { Camera, Lock, Scale, Wifi, WifiOff } from 'lucide-react'

export default function Weighbridge() {
  const [readings, setReadings] = useState<WeighReading[]>(initialWeighReadings)
  const [offlineEdge, setOfflineEdge] = useState(false)
  const [liveKg, setLiveKg] = useState(31840)
  const [lockedMsg, setLockedMsg] = useState<string | null>(null)

  function captureAutomatedWeight() {
    const pass1 = 44250
    const pass2 = 14100
    const net = pass1 - pass2
    const waybill = 30000
    const variancePct = Number((((net - waybill) / waybill) * 100).toFixed(2))
    const ticketNo = `WB-${Math.floor(9044 + Math.random() * 50)}`
    const next: WeighReading = {
      ticketNo,
      plate: 'BDG-612-TT',
      product: 'Palm Kernel Cake (PKC)',
      direction: 'OUTBOUND',
      pass1Kg: pass1,
      pass2Kg: pass2,
      netKg: net,
      waybillKg: waybill,
      variancePct,
      hmac: `hmac:${Math.random().toString(16).slice(2, 6)}...9f4c`,
      cameraSnap: 'ANPR + Overhead Captured',
      syncState: offlineEdge ? 'EDGE_SQLITE_QUEUED' : 'CLOUD_SYNCED',
      flagged: Math.abs(variancePct) > 0.5,
      time: 'Just now',
    }
    setLiveKg(pass1)
    setReadings([next, ...readings])
    setLockedMsg(
      `${ticketNo} stabilized (≤5kg over 5s) · Signed with ${next.hmac} · ${
        offlineEdge ? 'Queued in encrypted local SQLite buffer' : 'Synced to cloud'
      }.`
    )
  }

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Module 4 · Tamper-Proof Automated Weighbridge IoT</h2>
          <p className="panel-sub">
            RS232/Modbus 5Hz capture, HMAC-SHA256 weight lock, ANPR snapshot, and ±0.5% waybill variance audit
          </p>
        </div>
        <button
          type="button"
          className={`btn btn-sm ${offlineEdge ? 'btn-danger' : 'btn-ghost'}`}
          onClick={() => setOfflineEdge((v) => !v)}
        >
          {offlineEdge ? <WifiOff size={14} /> : <Wifi size={14} />}
          {offlineEdge ? 'Edge Offline (SQLite Queue)' : 'Cloud Online'}
        </button>
      </div>

      <div className="split" style={{ marginBottom: '1.25rem' }}>
        <section className="panel panel-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Scale size={18} color="#1f7a4d" />
              <h3 className="panel-title" style={{ margin: 0 }}>
                Live Edge Scale Daemon (5 Hz)
              </h3>
            </div>
            <span className="badge delivered">RS232 / Modbus TCP</span>
          </div>
          <div
            className="mono"
            style={{
              fontFamily: 'var(--serif)',
              fontSize: '2.6rem',
              fontWeight: 600,
              margin: '0.85rem 0 0.35rem',
              color: 'var(--ink)',
            }}
          >
            {liveKg.toLocaleString()} kg
          </div>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            Manual weight typing is disabled. Operator can only trigger lock once scale stabilizes (≤5 kg over
            5 seconds).
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={captureAutomatedWeight}>
            <Lock size={14} /> Lock Stabilized Weight &amp; Snap Camera
          </button>
          {lockedMsg && (
            <div className="soft-card ok-box" style={{ marginTop: '0.9rem', fontSize: '0.86rem' }}>
              {lockedMsg}
            </div>
          )}
        </section>

        <section className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Camera size={18} color="#1f7a4d" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              Hardware Integrity Controls
            </h3>
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.8 }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>Cryptographic Lock:</strong> Payload signed with{' '}
              <code>HMAC-SHA256</code> at the edge mini-PC
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Camera Binding:</strong> Automatic ANPR + overhead cargo
              snapshot on every pass
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Offline Continuity:</strong> Encrypted local SQLite
              store-and-forward queue during internet drops
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Variance Engine:</strong> Flags <code>VARIANCE_ALERT</code>{' '}
              automatically when |Net − Waybill| &gt; ±0.5%
            </li>
          </ul>
        </section>
      </div>

      <section className="panel">
        <div className="panel-pad">
          <h3 className="panel-title">Dual-Pass Net Weight &amp; Waybill Variance Ledger</h3>
          <p className="panel-sub">Immutable weighbridge tickets — zero unauthorized manual overrides</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Vehicle / Product</th>
                <th>Pass 1 / Pass 2</th>
                <th>Net vs Waybill</th>
                <th>Variance</th>
                <th>Integrity / Sync</th>
              </tr>
            </thead>
            <tbody>
              {readings.map((r) => (
                <tr key={r.ticketNo}>
                  <td className="mono">
                    <strong>{r.ticketNo}</strong>
                    <div className="muted" style={{ fontSize: '0.78rem' }}>
                      {r.time}
                    </div>
                  </td>
                  <td>
                    <strong className="mono">{r.plate}</strong>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {r.product} ({r.direction})
                    </div>
                  </td>
                  <td className="mono">
                    {r.pass1Kg.toLocaleString()} / {r.pass2Kg.toLocaleString()} kg
                  </td>
                  <td className="mono">
                    <strong>{r.netKg.toLocaleString()}</strong> vs {r.waybillKg.toLocaleString()} kg
                  </td>
                  <td className={`mono ${r.flagged ? 'neg' : 'pos'}`}>
                    {r.variancePct > 0 ? '+' : ''}
                    {r.variancePct}%
                    {r.flagged && (
                      <div>
                        <span className="badge critical">VARIANCE_ALERT</span>
                      </div>
                    )}
                  </td>
                  <td>
                    <div className="mono" style={{ fontSize: '0.78rem' }}>
                      {r.hmac}
                    </div>
                    <span className={`badge ${r.syncState === 'CLOUD_SYNCED' ? 'delivered' : 'high'}`}>
                      {r.syncState === 'CLOUD_SYNCED' ? 'Cloud Synced' : 'SQLite Queued'}
                    </span>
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
