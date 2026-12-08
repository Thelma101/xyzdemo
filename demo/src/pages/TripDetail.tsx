import { Link, useParams } from 'react-router-dom'
import { trips } from '../data'
import { ArrowLeft } from 'lucide-react'

export default function TripDetail() {
  const { id } = useParams()
  const trip = trips.find((t) => t.id === id) ?? trips[0]
  const points = trip.trail
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <main className="page">
      <Link to="/dashboard" className="tag" style={{ marginBottom: '0.75rem', display: 'inline-flex' }}>
        <ArrowLeft size={14} /> Back to command center
      </Link>

      <div className="section-head">
        <div>
          <h2>
            {trip.id} · {trip.product}
          </h2>
          <p className="panel-sub">
            {trip.vehicle} ({trip.fleet}) · {trip.driver} · {trip.origin} → {trip.destination}
          </p>
        </div>
        <span className={`badge ${trip.status}`}>{trip.status.replace('_', ' ')}</span>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="kpi">
          <div className="label">Dispatch net</div>
          <div className="value mono" style={{ fontSize: '1.6rem' }}>
            {(trip.netKg / 1000).toFixed(2)} t
          </div>
          <div className="hint">Weighbridge capture</div>
        </div>
        <div className="kpi">
          <div className="label">Seal</div>
          <div className="value mono" style={{ fontSize: '1.6rem' }}>
            {trip.sealNo}
          </div>
          <div className="hint">Logged at load</div>
        </div>
        <div className="kpi">
          <div className="label">Progress</div>
          <div className="value mono" style={{ fontSize: '1.6rem' }}>
            {trip.progress}%
          </div>
          <div className="hint">Route completion</div>
        </div>
        <div className="kpi">
          <div className="label">Variance</div>
          <div className="value mono" style={{ fontSize: '1.6rem' }}>
            {trip.varianceKg != null ? `${trip.varianceKg > 0 ? '+' : ''}${trip.varianceKg} kg` : '—'}
          </div>
          <div className="hint">{trip.status === 'held' ? 'Hold before close' : 'Vs tolerance'}</div>
        </div>
      </div>

      <div className="split">
        <section className="panel">
          <div className="panel-pad">
            <h3 className="panel-title">Live trail</h3>
            <p className="panel-sub">Amber path = actual · blue band = approved corridor</p>
          </div>
          <div className="map-wrap">
            <div className="map-grid" />
            <svg className="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path className="corridor" d="M8 82 C 30 70, 45 58, 70 45 S 95 30, 96 28 L 96 48 C 80 55, 55 68, 8 90 Z" />
              <path className="trail-path" d={path} vectorEffect="non-scaling-stroke" />
              {points.map((p, i) => (
                <circle
                  key={i}
                  className="pin"
                  cx={p.x}
                  cy={p.y}
                  r={i === points.length - 1 ? 2.2 : 1.4}
                />
              ))}
            </svg>
            <div
              style={{
                position: 'absolute',
                left: 16,
                bottom: 16,
                right: 16,
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12,
                color: 'var(--muted)',
              }}
            >
              <span>Origin · {trip.origin}</span>
              <span>{trip.destination}</span>
            </div>
          </div>
        </section>

        <section className="panel panel-pad">
          <h3 className="panel-title">Chain of custody</h3>
          <p className="panel-sub" style={{ marginBottom: '0.5rem' }}>
            Append-only events — nothing quiet gets rewritten
          </p>
          <ul className="timeline">
            {trip.events.map((e) => (
              <li key={e.id}>
                <span className="mono muted">{e.at}</span>
                <span className={`dot ${e.kind}`} />
                <div>
                  <strong>{e.label}</strong>
                  <div className="muted" style={{ fontSize: '0.85rem', marginTop: 2 }}>
                    {e.detail}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {trip.status === 'held' && (
            <div
              style={{
                marginTop: '1rem',
                padding: '0.9rem 1rem',
                borderRadius: 12,
                border: '1px solid rgba(232,93,76,0.35)',
                background: 'rgba(232,93,76,0.1)',
              }}
            >
              <strong>Settlement held</strong>
              <p className="panel-sub" style={{ marginTop: 4 }}>
                Critical seal alert must be resolved before this trip can be paid or closed. That is how
                revenue stays protected.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
