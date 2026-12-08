import { portChecks, stock } from '../data'
import { Fence, Droplets, Search, Camera } from 'lucide-react'

export default function PortSecurity() {
  const oil = stock.find((s) => s.product.includes('LPFO'))!

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Port &amp; petty theft</h2>
          <p className="panel-sub">Two common leaks: goods over the fence, and oil taken before it’s counted</p>
        </div>
      </div>

      <div className="hero-panel">
        <section className="panel panel-pad">
          <Fence size={22} color="#e8a317" />
          <h3 className="panel-title" style={{ marginTop: '0.75rem' }}>
            Fence dump → collect later
          </h3>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            Workers throw bags or materials over the perimeter, then recover them after shift. The demo
            controls below are what ops enforces in the yard — logged in the same system as trips.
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
            Oil skimmed before reporting
          </h3>
          <p className="panel-sub">
            If production is written down after someone has already taken product, the books look fine until
            the tank is dipped. Trip Control forces the daily triangle.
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
              LPFO · Shift A reconcile
            </div>
            <div className="mono" style={{ fontSize: '1.8rem', fontFamily: 'var(--serif)', color: '#ffb0a6' }}>
              {oil.variancePct.toFixed(2)}% gap
            </div>
            <p className="panel-sub" style={{ marginTop: 6 }}>
              Opening {oil.opening.toLocaleString()} + produced {oil.produced.toLocaleString()} − loaded{' '}
              {oil.loaded.toLocaleString()} ≠ closing {oil.closing.toLocaleString()} {oil.unit}
            </p>
          </div>
          <ul style={{ color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.1rem', marginBottom: 0 }}>
            <li>Tank dip at start and end of shift (two people)</li>
            <li>Meter ticket required before dispatch weigh</li>
            <li>Locked/sealed manifolds with camera coverage</li>
            <li>No jerry cans in the rack area</li>
          </ul>
        </section>
      </div>

      <section className="panel panel-pad">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div>
            <h3 className="panel-title">What the owner asks every morning</h3>
            <p className="panel-sub">Three questions — answered on one screen</p>
          </div>
        </div>
        <div className="port-grid" style={{ marginTop: '1rem' }}>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Camera size={18} color="#e8a317" />
            <div>
              <strong>Did anything leave the fence uncounted?</strong>
              <p className="panel-sub">Cameras, sterile strip, exit searches, incident log.</p>
            </div>
          </article>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Droplets size={18} color="#e8a317" />
            <div>
              <strong>Does oil in the tank match the books?</strong>
              <p className="panel-sub">Daily reconcile before the next shift signs off.</p>
            </div>
          </article>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Search size={18} color="#e8a317" />
            <div>
              <strong>Which trips are on hold?</strong>
              <p className="panel-sub">Broken seals, dark GPS, stock gaps — no silent write-offs.</p>
            </div>
          </article>
          <article style={{ display: 'flex', gap: '0.75rem' }}>
            <Fence size={18} color="#e8a317" />
            <div>
              <strong>Are contractors playing by the same rules?</strong>
              <p className="panel-sub">No live tracker / no seal compliance = no load.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
