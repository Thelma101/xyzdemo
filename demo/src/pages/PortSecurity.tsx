import { portChecks, stock } from '../data'
import { Fence, Droplets, Search, Camera } from 'lucide-react'

export default function PortSecurity() {
  const oil = stock.find((s) => s.product.includes('LPFO'))!

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Port theft</h2>
          <p className="panel-sub">Two common tricks: throw goods over the fence, or take oil before it is counted</p>
        </div>
      </div>

      <div className="hero-panel">
        <section className="panel panel-pad">
          <Fence size={22} color="#e8a317" />
          <h3 className="panel-title" style={{ marginTop: '0.75rem' }}>
            Throw over the fence, collect later
          </h3>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            Staff dump bags or materials near/over the fence, then pick them up after work. These controls
            make that hard — and log incidents in the same system as truck loads.
          </p>
          <div className="port-grid">
            {portChecks.map((c) => (
              <div
                key={c.title}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 12,
                  padding: '0.85rem',
                  background: 'rgba(0,0,0,0.18)',
                }}
              >
                <div className="muted" style={{ fontSize: '0.75rem' }}>
                  {c.title}
                </div>
                <div style={{ fontSize: '1.25rem', margin: '0.25rem 0', fontFamily: 'var(--serif)' }}>
                  {c.status}
                </div>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  {c.note}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel panel-pad">
          <Droplets size={22} color="#e8a317" />
          <h3 className="panel-title" style={{ marginTop: '0.75rem' }}>
            Take oil before the number is written
          </h3>
          <p className="panel-sub">
            If someone removes oil and the books are written afterward, the paper can look fine. A tank dip
            morning and evening catches the gap — no weighbridge needed.
          </p>
          <div
            style={{
              marginTop: '1.1rem',
              padding: '1rem',
              borderRadius: 12,
              background: 'rgba(232,93,76,0.1)',
              border: '1px solid rgba(232,93,76,0.28)',
            }}
          >
            <div className="muted" style={{ fontSize: '0.75rem' }}>
              LPFO · today’s tank check
            </div>
            <div className="mono" style={{ fontSize: '1.8rem', fontFamily: 'var(--serif)', color: '#ffb0a6' }}>
              {oil.variancePct.toFixed(2)}% short
            </div>
            <p className="panel-sub" style={{ marginTop: 6 }}>
              Start {oil.opening.toLocaleString()} + produced {oil.produced.toLocaleString()} − loaded{' '}
              {oil.loaded.toLocaleString()} does not equal left {oil.closing.toLocaleString()} {oil.unit}
            </p>
          </div>
          <ul style={{ color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.1rem', marginBottom: 0 }}>
            <li>Dip the tank at start and end of shift (two people)</li>
            <li>Loading must match the meter reading</li>
            <li>Lock and seal tank outlets; put cameras on them</li>
            <li>No jerry cans in the loading area</li>
          </ul>
        </section>
      </div>

      <section className="panel panel-pad">
        <h3 className="panel-title">Three questions for the owner every morning</h3>
        <div className="port-grid" style={{ marginTop: '1rem' }}>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Camera size={18} color="#e8a317" />
            <div>
              <strong>Did anything leave the fence uncounted?</strong>
              <p className="panel-sub">Cameras, clear strip, exit checks.</p>
            </div>
          </article>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Droplets size={18} color="#e8a317" />
            <div>
              <strong>Does oil in the tank match the books?</strong>
              <p className="panel-sub">Finish the daily check before the next shift.</p>
            </div>
          </article>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Search size={18} color="#e8a317" />
            <div>
              <strong>Which loads have payment paused?</strong>
              <p className="panel-sub">Broken seals, silent trackers, stock gaps.</p>
            </div>
          </article>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Fence size={18} color="#e8a317" />
            <div>
              <strong>Are contractors on the same rules?</strong>
              <p className="panel-sub">No working tracker / no seal = no load.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
