import { Link, useParams } from 'react-router-dom'
import { trips } from '../data'
import { ArrowLeft } from 'lucide-react'

const statusLabel: Record<string, string> = {
  held: 'payment paused',
  in_transit: 'on the road',
  delivered: 'delivered',
  loading: 'loading',
}

export default function TripDetail() {
  const { id } = useParams()
  const trip = trips.find((t) => t.id === id) ?? trips[0]
  const points = trip.trail
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <main className="page">
      <Link to="/dashboard" className="tag" style={{ marginBottom: '0.75rem', display: 'inline-flex' }}>
        <ArrowLeft size={14} /> Back to today
      </Link>

      <div className="section-head">
        <div>
          <h2>
            {trip.product} · {trip.vehicle}
          </h2>
          <p className="panel-sub">
            {trip.driver} ({trip.fleet}) · {trip.origin} → {trip.destination}
          </p>
        </div>
        <span className={`badge ${trip.status}`}>{statusLabel[trip.status]}</span>
      </div>

      <div className="kpi-grid">
        <div className="kpi">
          <div className="label">{trip.qtyLabel}</div>
          <div className="value mono" style={{ fontSize: '1.55rem' }}>
            {trip.qtyValue}
          </div>
          <div className="hint">{trip.measureHow}</div>
        </div>
        <div className="kpi">
          <div className="label">Seal number</div>
          <div className="value mono" style={{ fontSize: '1.55rem' }}>
            {trip.sealNo}
          </div>
          <div className="hint">Must match at delivery</div>
        </div>
        <div className="kpi">
          <div className="label">Journey</div>
          <div className="value mono" style={{ fontSize: '1.55rem' }}>
            {trip.progress}%
          </div>
          <div className="hint">How far along the route</div>
        </div>
        <div className="kpi">
          <div className="label">Result</div>
          <div className="value mono" style={{ fontSize: '1.35rem' }}>
            {trip.mismatch ?? (trip.status === 'held' ? 'Under review' : '—')}
          </div>
          <div className="hint">{trip.status === 'held' ? 'Do not pay yet' : 'Vs allowed gap'}</div>
        </div>
      </div>

      <div className="split">
        <section className="panel">
          <div className="panel-pad">
            <h3 className="panel-title">Where the truck went</h3>
            <p className="panel-sub">Gold line = actual path · blue band = roads we allow</p>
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
              <span>Start · {trip.origin}</span>
              <span>{trip.destination}</span>
            </div>
          </div>
        </section>

        <section className="panel panel-pad">
          <h3 className="panel-title">What happened, step by step</h3>
          <p className="panel-sub" style={{ marginBottom: '0.5rem' }}>
            Every step is saved. Nobody can quietly edit the past.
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
              <strong>Payment paused</strong>
              <p className="panel-sub" style={{ marginTop: 4 }}>
                The seal was opened on the road. Fix the case first — then you can close the trip and pay.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
