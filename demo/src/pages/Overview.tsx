import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Scale, Radio, Smartphone } from 'lucide-react'

const pillars = [
  {
    icon: Scale,
    title: 'Weigh & seal at origin',
    text: 'Every truck leaves with a bridge ticket and numbered seal. That number is your baseline.',
  },
  {
    icon: Radio,
    title: 'Track mixed fleets',
    text: 'Owned and contractor trucks on one map. Dark GPS or off-route stops raise alerts in minutes.',
  },
  {
    icon: Smartphone,
    title: 'Proof of delivery',
    text: 'Receiver OTP + photo + location — even when the customer has no weighbridge.',
  },
  {
    icon: ShieldCheck,
    title: 'Catch port theft early',
    text: 'Fence controls, exit searches, and daily oil stock balance so product isn’t skimmed before it’s counted.',
  },
]

export default function Overview() {
  return (
    <main className="page">
      <section className="hero-panel">
        <div>
          <p className="tag" style={{ marginBottom: '0.85rem' }}>
            <span className="live-dot" /> Operations · Loss prevention · Revenue protection
          </p>
          <h2 className="display">
            See every load. <em>Stop the leak.</em>
          </h2>
          <p className="lede">
            XYZ produces oil and building materials. This demo shows how Trip Control gives the owner a clear
            chain of custody — from the weighbridge and port gate to the destination — so fraud shows up the
            same day, not at month-end.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/dashboard">
              Open command center <ArrowRight size={16} />
            </Link>
            <Link className="btn btn-ghost" to="/trips/TRP-2408">
              Inspect a held tanker
            </Link>
          </div>
        </div>

        <aside className="panel panel-pad">
          <p className="panel-title">What the owner should expect</p>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            One system. Four signals that must agree.
          </p>
          <ol style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            <li>
              <strong style={{ color: 'var(--text)' }}>Weight</strong> captured at load
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>Seal</strong> intact until delivery
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>GPS</strong> on the approved route
            </li>
            <li>
              <strong style={{ color: 'var(--text)' }}>POD</strong> confirmed by the receiver
            </li>
          </ol>
          <p className="panel-sub" style={{ marginTop: '1rem' }}>
            If any signal breaks, the trip is flagged — and settlement can wait.
          </p>
        </aside>
      </section>

      <div className="port-grid" style={{ marginBottom: '1.25rem' }}>
        {pillars.map(({ icon: Icon, title, text }) => (
          <article key={title} className="panel panel-pad">
            <Icon size={20} color="#e8a317" style={{ marginBottom: '0.65rem' }} />
            <h3 className="panel-title">{title}</h3>
            <p className="panel-sub">{text}</p>
          </article>
        ))}
      </div>

      <section className="panel panel-pad">
        <div className="section-head">
          <div>
            <h2>Demo walkthrough</h2>
            <p className="panel-sub">Use these screens with the client — about 5 minutes.</p>
          </div>
        </div>
        <div className="split">
          <div>
            <p className="muted" style={{ marginTop: 0, lineHeight: 1.6 }}>
              1. <Link to="/dashboard">Command center</Link> — live KPIs, alerts, stock variance.
              <br />
              2. <Link to="/trips/TRP-2408">Live trip</Link> — tanker held for a broken seal off-route.
              <br />
              3. <Link to="/port">Port &amp; theft</Link> — fence dumps and oil under-declaration.
              <br />
              4. <Link to="/field">Field app</Link> — what loaders and drivers actually tap.
            </p>
          </div>
          <div className="panel-pad" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 12 }}>
            <p className="panel-title">Build vs buy (reminder)</p>
            <p className="panel-sub">
              We build the fraud brain. We rent GPS, maps, SMS, and scale feeds. Full detail is in{' '}
              <code style={{ color: '#f6d48a' }}>docs/VENDOR_SHORTLIST_AND_BUILD_VS_BUY.md</code>.
            </p>
          </div>
        </div>
      </section>

      <p className="footer-note">Interactive prototype · sample data · not connected to live devices yet</p>
    </main>
  )
}
