import { useState } from 'react'
import { initialVisitors, type VisitorRecord } from '../data'
import { CheckCircle2, Fingerprint, QrCode, UserPlus } from 'lucide-react'

export default function VmsGate() {
  const [visitors, setVisitors] = useState<VisitorRecord[]>(initialVisitors)
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [nin, setNin] = useState('')
  const [zone, setZone] = useState('Loading Bay B')
  const [kioskResult, setKioskResult] = useState<string | null>(null)

  function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !company.trim()) return
    const ref = `VMS-${Math.floor(8850 + Math.random() * 140)}`
    const next: VisitorRecord = {
      id: `V-${Date.now()}`,
      bookingRef: ref,
      name: name.trim(),
      company: company.trim(),
      ninHash: nin ? `sha256:${nin.slice(0, 4)}...verified` : 'Pending NIMC',
      host: 'Operations Host',
      zone,
      slot: 'Today · 14:00 – 16:00',
      type: 'First-Time (NIMC)',
      matchScore: 0,
      clearanceTime: '—',
      status: 'PENDING_HOST',
      lastCheckpoint: 'Pre-Registered Online',
    }
    setVisitors([next, ...visitors])
    setName('')
    setCompany('')
    setNin('')
    setKioskResult(`Booking ${ref} created — QR code dispatched via SMS/Email.`)
  }

  function simulateScan(mode: 'nimc' | 'local') {
    if (mode === 'nimc') {
      setKioskResult(
        'NIMC Live Facial Match: 91.4% (≥85% pass) · 512-dim embedding encrypted (AES-256) & cached in pgvector · Cleared in 3.1s.'
      )
    } else {
      setKioskResult(
        'Local pgvector Fast-Track: 95.1% cosine similarity (≥88% pass) · Zero NIMC API cost · Cleared in 1.1s.'
      )
    }
  }

  function approveHost(id: string) {
    setVisitors((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              status: 'CLEARED',
              matchScore: 90.4,
              clearanceTime: '2.8s',
              lastCheckpoint: 'Main Gate → Cleared',
            }
          : v
      )
    )
  }

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Module 1 · VMS &amp; Biometric Gate</h2>
          <p className="panel-sub">Mandatory online slot booking, NIMC NIN facial match, and &lt;2s local fast-track</p>
        </div>
      </div>

      <div className="split" style={{ marginBottom: '1.25rem' }}>
        <section className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <UserPlus size={18} color="#1f7a4d" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              Online Pre-Registration Portal
            </h3>
          </div>
          <form onSubmit={handleRegister} style={{ display: 'grid', gap: '0.75rem' }}>
            <div className="field-grid">
              <input
                className="input"
                placeholder="Visitor / Contractor Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                className="input"
                placeholder="Company / Organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>
            <div className="field-grid">
              <input
                className="input"
                placeholder="11-digit NIMC NIN"
                value={nin}
                onChange={(e) => setNin(e.target.value)}
              />
              <select className="select" value={zone} onChange={(e) => setZone(e.target.value)}>
                <option>Loading Bay B</option>
                <option>Shea Pack House</option>
                <option>Oil Refining Zone</option>
                <option>Procurement Office</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-sm" style={{ justifySelf: 'start' }}>
              <QrCode size={15} /> Reserve Slot &amp; Generate QR
            </button>
          </form>
        </section>

        <section className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Fingerprint size={18} color="#1f7a4d" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              Gate Biometric Kiosk Simulator
            </h3>
          </div>
          <p className="panel-sub" style={{ marginBottom: '0.9rem' }}>
            First-time visitors verify live face vs. NIMC portrait (≥85%). Repeat contractors clear via local
            pgvector cache (≥88%) in &lt;2 seconds.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => simulateScan('local')}>
              Simulate Repeat Contractor (&lt;2s)
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => simulateScan('nimc')}>
              Simulate First-Time NIMC Match
            </button>
          </div>
          {kioskResult && (
            <div className="soft-card ok-box" style={{ marginTop: '0.9rem', fontSize: '0.88rem' }}>
              <CheckCircle2 size={15} color="#1f7a4d" style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {kioskResult}
            </div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-pad">
          <h3 className="panel-title">Active Visitors &amp; Multi-Checkpoint Mesh</h3>
          <p className="panel-sub">Real-time zone tracking, walk-in host approvals, and overstay alerts</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Ref</th>
                <th>Visitor</th>
                <th>Verification</th>
                <th>Match / Time</th>
                <th>Checkpoint</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visitors.map((v) => (
                <tr key={v.id}>
                  <td className="mono">{v.bookingRef}</td>
                  <td>
                    <strong>{v.name}</strong>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {v.company} · {v.zone}
                    </div>
                  </td>
                  <td>{v.type}</td>
                  <td className="mono">
                    {v.matchScore > 0 ? `${v.matchScore}% · ${v.clearanceTime}` : 'Pending'}
                  </td>
                  <td className="muted">{v.lastCheckpoint}</td>
                  <td>
                    {v.status === 'PENDING_HOST' ? (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => approveHost(v.id)}
                      >
                        Host Approve
                      </button>
                    ) : (
                      <span
                        className={`badge ${
                          v.status === 'OVERSTAY' ? 'critical' : v.status === 'CLEARED' ? 'delivered' : 'medium'
                        }`}
                      >
                        {v.status}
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
