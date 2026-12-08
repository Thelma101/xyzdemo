import { Link } from 'react-router-dom'
import { alerts, kpis, stock, trips } from '../data'

const statusLabel: Record<string, string> = {
  held: 'payment paused',
  in_transit: 'on the road',
  delivered: 'delivered',
  loading: 'loading',
}

export default function Dashboard() {
  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Today</h2>
          <p className="panel-sub">Owner view — what needs attention before you pay anyone</p>
        </div>
        <span className="tag">
          <span className="live-dot" /> Sample live view
        </span>
      </div>

      <div className="kpi-grid">
        {kpis.map((k) => (
          <div className="kpi" key={k.label}>
            <div className="label">{k.label}</div>
            <div className="value mono">{k.value}</div>
            <div className="hint">{k.hint}</div>
          </div>
        ))}
      </div>

      <div className="split">
        <section className="panel">
          <div className="panel-pad">
            <h3 className="panel-title">Problems to check</h3>
            <p className="panel-sub">Tap one to see the full story</p>
          </div>
          <div className="list">
            {alerts.map((a) => (
              <Link
                key={a.id}
                className="row"
                to={a.tripId.startsWith('TRP') ? `/trips/${a.tripId}` : '/port'}
              >
                <span className={`badge ${a.severity}`}>{a.severity}</span>
                <div>
                  <strong>{a.title}</strong>
                  <div className="muted" style={{ fontSize: '0.85rem', marginTop: 4 }}>
                    {a.plain}
                  </div>
                </div>
                <span className="muted" style={{ fontSize: '0.78rem' }}>
                  {a.ago}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-pad">
            <h3 className="panel-title">Loads today</h3>
            <p className="panel-sub">Company + contractor trucks</p>
          </div>
          <div className="list">
            {trips.map((t) => (
              <Link key={t.id} className="row" to={`/trips/${t.id}`}>
                <span className={`badge ${t.status}`}>{statusLabel[t.status]}</span>
                <div>
                  <strong>
                    {t.product} · {t.vehicle}
                  </strong>
                  <div className="muted" style={{ fontSize: '0.85rem', marginTop: 4 }}>
                    {t.qtyValue} · {t.driver}
                  </div>
                </div>
                <span className="mono muted" style={{ fontSize: '0.85rem' }}>
                  {t.qtyValue.split(' ')[0]}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="panel" style={{ marginTop: '1rem' }}>
        <div className="panel-pad">
          <h3 className="panel-title">Did the tanks and stores match today?</h3>
          <p className="panel-sub">
            Start + produced − loaded should equal what is left. Red = investigate today (no weighbridge
            required — this is tank dips and counts).
          </p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Start</th>
                <th>Produced</th>
                <th>Loaded out</th>
                <th>Left</th>
                <th>Gap</th>
              </tr>
            </thead>
            <tbody>
              {stock.map((s) => (
                <tr key={s.product}>
                  <td>{s.product}</td>
                  <td className="mono">
                    {s.opening.toLocaleString()} {s.unit}
                  </td>
                  <td className="mono">{s.produced.toLocaleString()}</td>
                  <td className="mono">{s.loaded.toLocaleString()}</td>
                  <td className="mono">{s.closing.toLocaleString()}</td>
                  <td className={`mono ${s.variancePct < -0.5 ? 'neg' : 'pos'}`}>
                    {s.variancePct.toFixed(2)}%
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
