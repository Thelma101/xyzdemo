import { useState } from 'react'
import { Check } from 'lucide-react'

const steps = [
  {
    title: '1 · Start the load',
    body: 'Truck, driver, product, destination. Tracker must be on.',
  },
  {
    title: '2 · Weighbridge',
    body: 'Capture gross / tare / net ticket. No ticket = no exit.',
  },
  {
    title: '3 · Seal the load',
    body: 'Seal number + photo. Two people confirm.',
  },
  {
    title: '4 · Traffic slot & gate',
    body: 'Holding bay → outbound slot → gate exit on camera.',
  },
  {
    title: '5 · Delivery / export confirm',
    body: 'Receiver or export desk confirms. Trip can close if clean.',
  },
]

export default function FieldFlow() {
  const [active, setActive] = useState(1)

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Field</h2>
          <p className="panel-sub">Weigh · seal · traffic · gate</p>
        </div>
      </div>

      <div className="split">
        <div className="phone">
          <div className="phone-bar">
            <span>09:41</span>
            <span>Field</span>
            <span>LTE</span>
          </div>
          <div className="phone-body">
            <p style={{ margin: '0 0 0.35rem', fontFamily: 'var(--serif)', fontSize: '1.55rem' }}>
              Load TRP-2407
            </p>
            <p className="muted" style={{ margin: '0 0 1rem', fontSize: '0.85rem' }}>
              Noodles · ABC-771 · contractor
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
              {active < steps.length - 1 ? 'Confirm this step' : 'Complete'}
            </button>
          </div>
        </div>

        <section className="panel panel-pad">
          <h3 className="panel-title">Yard rules</h3>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.75 }}>
            <li>Weighbridge ticket on every load</li>
            <li>Seal before leaving the bay</li>
            <li>Follow traffic slot — no jumping the queue</li>
            <li>Contractors follow the same rules</li>
            <li>VMS covers weighbridge and gates</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
