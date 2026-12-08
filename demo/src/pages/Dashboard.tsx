import { Link } from 'react-router-dom'
import { alerts, kpis, stock, trips } from '../data'

export default function Dashboard() {
  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Command center</h2>
          <p className="panel-sub">Owner view — same-day visibility across fleets and products</p>
        </div>
        <span className="tag">
          <span className="live-dot" /> Live demo feed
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
            <h3 className="panel-title">Open alerts</h3>
            <p className="panel-sub">Rules engine — weight, seal, GPS, stock</p>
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
                    {a.detail}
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
            <h3 className="panel-title">Active trips</h3>
            <p className="panel-sub">Mixed fleet · origin truth model</p>
          </div>
          <div className="list">
            {trips.map((t) => (
              <Link key={t.id} className="row" to={`/trips/${t.id}`}>
                <span className={`badge ${t.status}`}>{t.status.replace('_', ' ')}</span>
                <div>
                  <strong>
                    {t.id} · {t.product}
                  </strong>
                  <div className="muted" style={{ fontSize: '0.85rem', marginTop: 4 }}>
                    {t.vehicle} · {t.fleet} · {t.driver}
                  </div>
                </div>
                <span className="mono muted" style={{ fontSize: '0.85rem' }}>
                  {(t.netKg / 1000).toFixed(1)} t
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="panel" style={{ marginTop: '1rem' }}>
        <div className="panel-pad">
          <h3 className="panel-title">Daily stock reconcile</h3>
          <p className="panel-sub">Opening + produced − loaded should match closing. Red = investigate today.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Opening</th>
                <th>Produced</th>
                <th>Loaded</th>
                <th>Closing</th>
                <th>Variance</th>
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
