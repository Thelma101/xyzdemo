import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { liveApi } from '../api/services'
import { type WeighReading } from '../data'
import { Camera, Lock, Scale, Wifi, WifiOff } from 'lucide-react'

interface Props {
  readings: WeighReading[]
  onRefresh: () => Promise<void>
}

export default function Weighbridge({ readings: liveReadings, onRefresh }: Props) {
  const { token, siteId } = useAuth()
  const [readings, setReadings] = useState<WeighReading[]>(liveReadings)
  const [offlineEdge, setOfflineEdge] = useState(false)
  const [liveKg, setLiveKg] = useState(liveReadings[0]?.pass1Kg || 31840)
  const [lockedMsg, setLockedMsg] = useState<string | null>(null)

  useEffect(() => {
    setReadings(liveReadings)
    if (liveReadings[0]?.pass1Kg) setLiveKg(liveReadings[0].pass1Kg)
  }, [liveReadings])

  async function captureAutomatedWeight() {
    if (token) {
      try {
        await liveApi.demoScaleLock(token, siteId)
        setLockedMsg('Live scale lock recorded. Ticket list refreshed from the backend.')
        await onRefresh()
        return
      } catch (err) {
        setLockedMsg(err instanceof Error ? err.message : 'Could not lock weight on the live system.')
        return
      }
    }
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
      hmac: `SEAL-${Math.random().toString(16).slice(2, 6).toUpperCase()}`,
      cameraSnap: 'Plate & Cargo Photo Saved',
      syncState: offlineEdge ? 'EDGE_SQLITE_QUEUED' : 'CLOUD_SYNCED',
      flagged: Math.abs(variancePct) > 0.5,
      time: 'Just now',
    }
    setLiveKg(pass1)
    setReadings([next, ...readings])
    setLockedMsg(
      `${ticketNo} locked automatically · Tamper-proof seal applied · Plate & cargo photos saved · ${
        offlineEdge ? 'Stored in local offline backup queue' : 'Uploaded to cloud'
      }.`
    )
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Automated Weighbridge</h2>
          <p className="page-sub">
            Direct scale reading (no manual typing), tamper-proof digital seal, plate &amp; cargo photos, and ±0.5% waybill check
          </p>
        </div>
        <button
          type="button"
          className={`btn btn-sm ${offlineEdge ? 'btn-danger' : 'btn-ghost'}`}
          onClick={() => setOfflineEdge((v) => !v)}
        >
          {offlineEdge ? <WifiOff size={14} /> : <Wifi size={14} />}
          {offlineEdge ? 'Offline Backup Mode' : 'Cloud Online'}
        </button>
      </div>

      <div className="split">
        <section className="panel panel-pad">
          <div className="panel-head">
            <h3 className="panel-title">
              <Scale size={16} color="#059669" /> Live Weighbridge Reader
            </h3>
            <span className="badge delivered">Auto-Connected</span>
          </div>
          <div
            className="mono"
            style={{
              fontSize: 34,
              fontWeight: 700,
              margin: '6px 0 8px',
              color: 'var(--text)',
            }}
          >
            {liveKg.toLocaleString()} kg
          </div>
          <p className="panel-sub" style={{ marginBottom: 14 }}>
            Manual weight typing is disabled. The operator can only lock the ticket once the scale
            reading settles (within 5 kg for 5 seconds).
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={captureAutomatedWeight}>
            <Lock size={14} /> Lock Weight &amp; Snap Photos
          </button>
          {lockedMsg && (
            <div className="ok-box" style={{ marginTop: 12 }}>
              <span>{lockedMsg}</span>
            </div>
          )}
        </section>

        <section className="panel panel-pad">
          <div className="panel-head">
            <h3 className="panel-title">
              <Camera size={16} color="#059669" /> Anti-Tamper Controls
            </h3>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--muted)', lineHeight: 1.8 }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>Tamper-Proof Digital Seal:</strong> Every
              weight ticket is digitally signed by the weighbridge mini-PC before leaving the cabin.
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Plate &amp; Cargo Photos:</strong> Automatic
              front license plate and overhead cargo snapshots on every weigh-in and weigh-out.
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Offline Backup Queue:</strong> If internet
              drops, tickets save safely on the local mini-PC and upload automatically when back online.
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Waybill Mismatch Alert:</strong> Flags an
              automatic alert whenever actual cargo weight differs from the waybill by more than ±0.5%.
            </li>
          </ul>
        </section>
      </div>

      <section className="panel">
        <div className="panel-pad" style={{ paddingBottom: 10 }}>
          <h3 className="panel-title">Cargo Weight vs. Waybill Check</h3>
          <p className="panel-sub">Locked weighbridge tickets — zero unauthorized manual edits</p>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Vehicle / Commodity</th>
                <th>Gross / Tare</th>
                <th>Actual vs. Waybill</th>
                <th>Difference</th>
                <th>Seal / Sync</th>
              </tr>
            </thead>
            <tbody>
              {readings.map((r) => (
                <tr key={r.ticketNo}>
                  <td className="mono">
                    <strong>{r.ticketNo}</strong>
                    <div style={{ fontSize: 11.5, color: 'var(--subtle)' }}>{r.time}</div>
                  </td>
                  <td>
                    <strong className="mono">{r.plate}</strong>
                    <div style={{ fontSize: 12, color: 'var(--subtle)' }}>
                      {r.product} ({r.direction})
                    </div>
                  </td>
                  <td className="mono">
                    {r.pass1Kg.toLocaleString()} / {r.pass2Kg.toLocaleString()} kg
                  </td>
                  <td className="mono">
                    <strong>{r.netKg.toLocaleString()}</strong> vs {r.waybillKg.toLocaleString()} kg
                  </td>
                  <td>
                    <span className={`badge ${r.flagged ? 'flagged' : 'delivered'}`}>
                      {r.variancePct > 0 ? '+' : ''}
                      {r.variancePct}% {r.flagged ? '· Mismatch' : ''}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${r.syncState === 'CLOUD_SYNCED' ? 'delivered' : 'warn'}`}>
                      {r.syncState === 'CLOUD_SYNCED' ? 'Sealed · Synced' : 'Sealed · Offline Queue'}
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
