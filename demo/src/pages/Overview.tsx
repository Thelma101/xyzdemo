import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { measureGuide } from '../data'

export default function Overview() {
  return (
    <main className="page">
      <section className="hero-panel">
        <div>
          <p className="tag" style={{ marginBottom: '0.85rem' }}>
            <span className="live-dot" /> For the owner — plain English
          </p>
          <h2 className="display">
            Know what left. <em>Know if it arrived.</em>
          </h2>
          <p className="lede">
            XYZ moves oil and building materials. This system records every load, watches the truck on the
            road, and alerts you the same day if something looks wrong — even without a weighbridge.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/dashboard">
              See today’s problems <ArrowRight size={16} />
            </Link>
            <Link className="btn btn-ghost" to="/trips/TRP-2408">
              Show me one bad trip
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
            <XCircle size={18} className="icon-accent" color="#c23b2e" />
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

      <section className="panel" style={{ marginBottom: '1.25rem' }}>
        <div className="panel-pad">
          <h3 className="panel-title">No weighbridge? Here’s how we still count</h3>
          <p className="panel-sub">Quantity is still recorded — just with tools that fit your site.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>How we count it</th>
                <th>Note</th>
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

      <section className="panel panel-pad">
        <h3 className="panel-title">3-minute client walkthrough</h3>
        <p className="muted" style={{ margin: '0.5rem 0 0', lineHeight: 1.7 }}>
          1. This page — the idea.
          <br />
          2. <Link to="/dashboard">Today</Link> — what needs your attention.
          <br />
          3. <Link to="/trips/TRP-2408">Problem trip</Link> — seal opened; payment paused.
          <br />
          4. <Link to="/port">Port theft</Link> — fence + oil skim.
          <br />
          5. <Link to="/field">Phone app</Link> — what staff tap (optional).
        </p>
      </section>

      <p className="footer-note">Sample story for XYZ · not live devices yet</p>
    </main>
  )
}
