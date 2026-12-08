import { securityChecks } from '../data'
import { Camera, Scale, Truck } from 'lucide-react'

const green = '#1f7a4d'

export default function PortSecurity() {
  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Security &amp; traffic</h2>
          <p className="panel-sub">VMS cameras, gate flow, and weighbridge status</p>
        </div>
      </div>

      <div className="port-grid" style={{ marginBottom: '1.25rem' }}>
        {securityChecks.map((c) => (
          <div key={c.title} className="panel panel-pad">
            <div className="muted" style={{ fontSize: '0.75rem' }}>
              {c.title}
            </div>
            <div style={{ fontSize: '1.45rem', margin: '0.3rem 0', fontFamily: 'var(--serif)', fontWeight: 600 }}>
              {c.status}
            </div>
            <div className="muted" style={{ fontSize: '0.85rem' }}>
              {c.note}
            </div>
          </div>
        ))}
      </div>

      <div className="split">
        <section className="panel panel-pad">
          <Camera size={22} color={green} />
          <h3 className="panel-title" style={{ marginTop: '0.75rem' }}>
            Security VMS
          </h3>
          <p className="panel-sub">
            Cameras cover weighbridge, inbound/outbound gates, warehouses, and export staging. If a seal is
            opened on site, security sees it and the load can be held.
          </p>
          <ul style={{ color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.1rem', marginBottom: 0 }}>
            <li>Live view + short replay</li>
            <li>Alert when a camera goes offline</li>
            <li>Link clip to the trip ID</li>
          </ul>
        </section>

        <section className="panel panel-pad">
          <Truck size={22} color={green} />
          <h3 className="panel-title" style={{ marginTop: '0.75rem' }}>
            Traffic control
          </h3>
          <p className="panel-sub">
            Trucks get a slot: arrive → weigh → load/seal → hold bay → exit. Stops pile-ups at the gate and
            keeps export trucks moving.
          </p>
          <ul style={{ color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.1rem', marginBottom: 0 }}>
            <li>Inbound queue length</li>
            <li>Holding bay release</li>
            <li>No exit without weigh ticket + seal</li>
          </ul>
        </section>
      </div>

      <section className="panel panel-pad" style={{ marginTop: '1rem' }}>
        <Scale size={22} color={green} />
        <h3 className="panel-title" style={{ marginTop: '0.75rem' }}>
          Weighbridge (on site)
        </h3>
        <p className="panel-sub">
          Existing bridge feeds each trip: gross, tare, net. Quantity mismatches raise an alert before the
          truck leaves.
        </p>
      </section>
    </main>
  )
}
