import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { measureGuide } from '../data'

export default function Overview() {
  return (
    <main className="page">
      <section className="hero-panel">
        <div>
          <h2 className="display">
            Know what left. <em>Know if it arrived.</em>
          </h2>
          <p className="lede">
            XYZ moves oil and building materials. This system records every load, watches the truck on the
            road, and alerts you the same day if something looks wrong — even without a weighbridge.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/dashboard">
              View today’s loads <ArrowRight size={16} />
            </Link>
            <Link className="btn btn-ghost" to="/trips/TRP-2408">
              Open held tanker
            </Link>
          </div>
        </div>

        <aside className="panel panel-pad">
          <p className="panel-title">Four things that must agree</p>
          <ol style={{ margin: '0.75rem 0 0', paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.75 }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>How much left</strong> — meter, bag count, or loader buckets
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Seal</strong> — still locked until delivery
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Tracker</strong> — truck stayed on the right road
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Customer OK</strong> — they confirm on their phone
            </li>
          </ol>
          <p className="panel-sub" style={{ marginTop: '1rem' }}>
            If one breaks → you see an alert → you can pause payment.
          </p>
        </aside>
      </section>

      <div className="split" style={{ marginBottom: '1.25rem' }}>
        <article className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <XCircle size={18} color="#c23b2e" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              Without this
            </h3>
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            <li>Oil “disappears” and you only notice at month-end</li>
            <li>Bags get thrown over the fence</li>
            <li>Drivers and clerks blame each other</li>
            <li>You still pay the transporter</li>
          </ul>
        </article>
        <article className="panel panel-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <CheckCircle2 size={18} color="#1f7a4d" />
            <h3 className="panel-title" style={{ margin: 0 }}>
              With this
            </h3>
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            <li>Alert in minutes when a seal opens or GPS dies</li>
            <li>Daily tank check catches skimmed oil</li>
            <li>One trip record with photos and names</li>
            <li>Pay only when the trip is clean</li>
          </ul>
        </article>
      </div>

      <section className="panel">
        <div className="panel-pad">
          <h3 className="panel-title">How quantity is recorded</h3>
          <p className="panel-sub">Works without a weighbridge.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Method</th>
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
