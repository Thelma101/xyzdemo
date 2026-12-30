import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { facilityCode } from '../api/mappers'
import { liveApi } from '../api/services'
import { type VisitorRecord } from '../data'
import { Bell, CheckCircle2, Fingerprint, QrCode, UserPlus } from 'lucide-react'

interface Props {
  visitors: VisitorRecord[]
  onRefresh: () => Promise<void>
}

export default function VmsGate({ visitors: liveVisitors, onRefresh }: Props) {
  const { token, siteId, user } = useAuth()
  const [visitors, setVisitors] = useState<VisitorRecord[]>(liveVisitors)
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [nin, setNin] = useState('')
  const [phone, setPhone] = useState('')
  const [zone, setZone] = useState('Loading Bay B')
  const [kioskResult, setKioskResult] = useState<string | null>(null)

  useEffect(() => {
    setVisitors(liveVisitors)
  }, [liveVisitors])

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !company.trim()) return
    if (token) {
      try {
        await liveApi.createBooking(token, {
          fullName: name.trim(),
          phone: phone.trim() || '08000000000',
          nin: nin.trim() || '10000000000',
          hostStaffId: user.id,
          hostName: user.name,
          facilityCode: facilityCode(siteId),
          purpose: `${company.trim()} · ${zone}`,
          slotTime: new Date().toISOString(),
          company: company.trim(),
        })
        setName('')
        setCompany('')
        setNin('')
        setPhone('')
        setKioskResult('Visit booked on the live system. Waiting for host approval.')
        await onRefresh()
        return
      } catch (err) {
        setKioskResult(err instanceof Error ? err.message : 'Could not book visit on the live system.')
        return
      }
    }
    const ref = `VMS-${Math.floor(8850 + Math.random() * 140)}`
    const next: VisitorRecord = {
      id: `V-${Date.now()}`,
      bookingRef: ref,
      name: name.trim(),
      company: company.trim(),
      ninHash: nin ? `NIN Verified (${nin.slice(0, 4)}****)` : 'Pending NIN',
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
    setKioskResult(`Pass ${ref} created — QR gate pass sent via SMS and Email.`)
  }

  function simulateScan(mode: 'nimc' | 'local') {
    if (mode === 'nimc') {
      setKioskResult(
        'Sample First-Time Check: Live face matched official National ID (NIN) photo · Encrypted face profile saved for future visits.'
      )
    } else {
      setKioskResult(
        'Sample Repeat Contractor Check: Matched saved face profile in under 2 seconds · No repeat NIN lookup needed.'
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
              clearanceTime: '< 2s',
              lastCheckpoint: 'Main Gate → Cleared',
            }
          : v
      )
    )
  }

  function notifyOverstay(visitorName: string) {
    setKioskResult(
      `Overstay reminder sent to ${visitorName} (SMS/WhatsApp) and Security Command alerted.`
    )
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Visitor &amp; Gate Pass</h2>
          <p className="page-sub">
            Online pre-registration, National ID (NIN) face verification at the gate, and fast-track for repeat contractors
          </p>
        </div>
      </div>

      <div className="split">
        <section className="panel panel-pad">
          <div className="panel-head">
            <h3 className="panel-title">
              <UserPlus size={16} color="#059669" /> Online Visitor Pre-Registration
            </h3>
          </div>
          <form onSubmit={handleRegister} style={{ display: 'grid', gap: 10 }}>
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
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <input
                className="input"
                placeholder="11-digit National ID (NIN)"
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
              <QrCode size={15} /> Book Slot &amp; Send QR Pass
            </button>
          </form>
        </section>

        <section className="panel panel-pad">
          <div className="panel-head">
            <h3 className="panel-title">
              <Fingerprint size={16} color="#059669" /> Gate Tablet Face Check (Preview)
            </h3>
          </div>
          <p className="panel-sub" style={{ marginBottom: 12 }}>
            First-time visitors are verified against their official NIN photo (≥85% match). Returning
            contractors clear against their saved face profile in under 2 seconds.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => simulateScan('local')}>
              Test Repeat Contractor (&lt;2s)
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => simulateScan('nimc')}>
              Test First-Time NIN Check
            </button>
          </div>
          {kioskResult && (
            <div className="ok-box" style={{ marginTop: 12 }}>
              <CheckCircle2 size={15} />
              <span>{kioskResult}</span>
            </div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-pad" style={{ paddingBottom: 10 }}>
          <h3 className="panel-title">Active Visitors &amp; Site Checkpoints</h3>
          <p className="panel-sub">
            Live checkpoint tracking inside the premises, host approvals, and overstay notifications
          </p>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Pass Ref</th>
                <th>Visitor</th>
                <th>Check Type</th>
                <th>Last Checkpoint</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visitors.map((v) => (
                <tr key={v.id}>
                  <td className="mono">{v.bookingRef}</td>
                  <td>
                    <strong>{v.name}</strong>
                    <div style={{ fontSize: 12, color: 'var(--subtle)' }}>
                      {v.company} · {v.zone}
                    </div>
                  </td>
                  <td>{v.type}</td>
                  <td>{v.lastCheckpoint}</td>
                  <td>
                    {v.status === 'PENDING_HOST' ? (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => approveHost(v.id)}
                      >
                        Approve Entry
                      </button>
                    ) : v.status === 'OVERSTAY' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="badge flagged">OVERSTAY</span>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => notifyOverstay(v.name)}
                        >
                          <Bell size={13} /> Notify
                        </button>
                      </div>
                    ) : (
                      <span className="badge delivered">CLEARED</span>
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
