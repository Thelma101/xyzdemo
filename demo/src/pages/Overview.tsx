import { Link } from 'react-router-dom'
import { ArrowRight, Camera, Scale, ShieldCheck, Truck } from 'lucide-react'
import { measureGuide, products } from '../data'

export default function Overview() {
  return (
    <main className="page">
      <section className="hero-panel">
        <div>
          <h2 className="display">
            Watch the yard. <em>Count every load.</em>
          </h2>
          <p className="lede">
            xyzgreenlunardemo helps XYZ move cooking oil, noodles, seasoning cubes, soya beans, and shea
            butter for export — with security cameras, traffic control, and weighbridge quantity checks.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/dashboard">
              View today <ArrowRight size={16} />
            </Link>
            <Link className="btn btn-ghost" to="/port">
              Open security
            </Link>
          </div>
          <p className="muted" style={{ marginTop: '1.1rem', fontSize: '0.92rem' }}>
            Products: {products.join(' · ')}
          </p>
        </div>

        <aside className="panel panel-pad">
          <p className="panel-title">What the system covers</p>
          <ul style={{ margin: '0.85rem 0 0', paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.8 }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>Security (VMS)</strong> — cameras on gates, yards, and load bays
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Traffic control</strong> — who enters, waits, and leaves
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Quantity</strong> — weighbridge ticket on every load
            </li>
          </ul>
        </aside>
      </section>

      <div className="port-grid" style={{ marginBottom: '1.25rem' }}>
        <article className="panel panel-pad">
          <Camera size={20} color="#1f7a4d" />
          <h3 className="panel-title" style={{ marginTop: '0.65rem' }}>
            Security VMS
          </h3>
          <p className="panel-sub">See gates, warehouses, and export staging. Alerts when a camera drops or a seal is opened on camera.</p>
        </article>
        <article className="panel panel-pad">
          <Truck size={20} color="#1f7a4d" />
          <h3 className="panel-title" style={{ marginTop: '0.65rem' }}>
            Traffic control
          </h3>
          <p className="panel-sub">Manage inbound queues, holding bays, and outbound slots so trucks don’t clog the yard.</p>
        </article>
        <article className="panel panel-pad">
          <Scale size={20} color="#1f7a4d" />
          <h3 className="panel-title" style={{ marginTop: '0.65rem' }}>
            Monitor quantity
          </h3>
          <p className="panel-sub">Every truck hits the weighbridge. Net weight is locked to the trip before the gate opens.</p>
        </article>
        <article className="panel panel-pad">
          <ShieldCheck size={20} color="#1f7a4d" />
          <h3 className="panel-title" style={{ marginTop: '0.65rem' }}>
            Weighbridge
          </h3>
          <p className="panel-sub">Already on site. The app pulls the ticket (gross / tare / net) into each load record.</p>
        </article>
      </div>

      <section className="panel">
        <div className="panel-pad">
          <h3 className="panel-title">Quantity by product</h3>
          <p className="panel-sub">Simple rule: no weigh ticket, no exit.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>How we count</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              {measureGuide.map((m) => (
                <tr key={m.product}>
                  <td>{m.product}</td>
                  <td>{m.method}</td>
                  <td className="muted">{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
