import { useState } from 'react'
import { Check } from 'lucide-react'

const steps = [
  {
    title: '1 · Create trip',
    body: 'Pick truck, driver, product, destination. System blocks load if tracker is offline.',
  },
  {
    title: '2 · Capture weight',
    body: 'Weighbridge ticket auto-pulls gross / tare / net. Manual entry is marked low-trust.',
  },
  {
    title: '3 · Apply seal',
    body: 'Enter seal number, take photo, dual sign-off. Seal becomes part of the trip record.',
  },
  {
    title: '4 · Gate out',
    body: 'Checkpoint scan. Trip goes in_transit. GPS trail starts streaming.',
  },
  {
    title: '5 · Proof of delivery',
    body: 'Receiver gets OTP. Driver captures photo + geo. Trip can close if no critical alerts.',
  },
]

export default function FieldFlow() {
  const [active, setActive] = useState(2)

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <h2>Field app</h2>
          <p className="panel-sub">What loaders, gate, and drivers use — keep it simple so adoption sticks</p>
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
              {active < steps.length - 1 ? 'Confirm step' : 'Submit POD'}
            </button>
          </div>
        </div>

        <section className="panel panel-pad">
          <h3 className="panel-title">Why this wins with staff</h3>
          <p className="panel-sub" style={{ marginBottom: '1rem' }}>
            Fraud systems fail when the app is painful. The field flow is five taps, photos where they
            matter, and hard stops only when risk is real.
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', lineHeight: 1.75 }}>
            <li>Works on Android-first devices common in the yard</li>
            <li>Offline queue for photos; GPS resumes when signal returns</li>
            <li>Same trip ID from plant → port → customer</li>
            <li>Contractor drivers use the same rules as owned fleet</li>
            <li>Exceptions go to an ops desk — not a WhatsApp group</li>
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
            <strong>Client line</strong>
            <p className="panel-sub" style={{ marginTop: 6 }}>
              “Your people already move trucks. We just make every handoff leave a record the company can
              trust — and pay against.”
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
