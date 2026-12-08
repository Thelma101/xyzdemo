import { useState } from 'react'
import { Check } from 'lucide-react'

const steps = [
  {
    title: '1 · Start the load',
    body: 'Choose truck, driver, product, destination. If the tracker is off, loading is blocked.',
  },
  {
    title: '2 · Record quantity',
    body: 'Oil: flow meter reading. Bags: count + photo. Sand/granite: loader bucket count. No weighbridge required.',
  },
  {
    title: '3 · Lock the seal',
    body: 'Enter seal number, take a photo, two people confirm.',
  },
  {
    title: '4 · Leave the gate',
    body: 'Gate officer confirms. Truck is now “on the road” and GPS is watched.',
  },
  {
    title: '5 · Customer confirms',
    body: 'Customer gets a code on their phone. Driver adds a photo. Trip can close if nothing is wrong.',
  },
]

export default function FieldFlow() {
  const [active, setActive] = useState(2)

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Phone app</h2>
          <p className="panel-sub">What loaders, gate staff, and drivers use — keep it simple</p>
        </div>
      </div>

      <div className="split">
        <div className="phone">
          <div className="phone-bar">
            <span>09:41</span>
            <span>XYZ Field</span>
            <span>LTE</span>
          </div>
          <div className="phone-body">
            <p style={{ margin: '0 0 0.35rem', fontFamily: 'var(--serif)', fontSize: '1.55rem' }}>
              Load TRP-2407
            </p>
            <p className="muted" style={{ margin: '0 0 1rem', fontSize: '0.85rem' }}>
              Cement bags · ABC-771 · contractor
            </p>

            {steps.map((s, i) => (
              <button
                key={s.title}
                type="button"
                className={`step ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                style={{ width: '100%', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}
              >
                <h4>
                  {i < active ? <Check size={14} style={{ marginRight: 6 }} /> : null}
                  {s.title}
                </h4>
                <p>{s.body}</p>
              </button>
            ))}

            <button className="btn btn-primary" type="button" style={{ width: '100%', justifyContent: 'center' }}>
              {active < steps.length - 1 ? 'Confirm this step' : 'Send customer code'}
            </button>
          </div>
        </div>

        <section className="panel panel-pad">
          <h3 className="panel-title">Why staff will use it</h3>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            If the phone steps are hard, people go back to paper. So we keep five clear steps and only hard-stop
            when risk is real.
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.75 }}>
            <li>Works on common Android phones in the yard</li>
            <li>Photos save even if network is weak</li>
            <li>Same load number from plant to customer</li>
            <li>Contractors follow the same rules</li>
            <li>Problems go to one desk — not a WhatsApp group</li>
          </ul>
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1rem',
              borderRadius: 12,
              border: '1px solid var(--line)',
              background: 'rgba(232,163,23,0.08)',
            }}
          >
            <strong>Line for the owner</strong>
            <p className="panel-sub" style={{ marginTop: 6 }}>
              “Your people already load trucks. We just make every handoff leave a record you can trust — and
              pay against.”
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
