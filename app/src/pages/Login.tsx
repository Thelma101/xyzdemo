import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'

const DEMO_ACCOUNTS = [
  { email: 'md@iilpsp.demo', label: 'Managing Director' },
  { email: 'cso@iilpsp.demo', label: 'Chief Security Officer' },
  { email: 'supply@iilpsp.demo', label: 'Supply Chain' },
  { email: 'supervisor@iilpsp.demo', label: 'Production Supervisor' },
  { email: 'gate@iilpsp.demo', label: 'Gate Security' },
  { email: 'yard@iilpsp.demo', label: 'Yard Marshal' },
  { email: 'admin@iilpsp.demo', label: 'Administrator' },
]

const DEMO_PASSWORD = 'Demo@12345'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await login(email, password)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login-shell">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <div className="brand-mark">OS</div>
          <div>
            <h1>Operations Console</h1>
            <p>Sign in to view live yard, gate, weighbridge, and security data</p>
          </div>
        </div>

        <label className="login-label">
          Email
          <input
            className="input"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="md@iilpsp.demo"
            required
          />
        </label>

        <label className="login-label">
          Password
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <div className="alert-box">{error}</div>}

        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        <div className="login-demo">
          <p>Demo accounts — tap to fill, then Sign in. Password for all: {DEMO_PASSWORD}</p>
          <div className="login-demo-grid">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setEmail(account.email)
                  setPassword(DEMO_PASSWORD)
                  setError(null)
                }}
              >
                {account.label}
              </button>
            ))}
          </div>
        </div>
      </form>
    </div>
  )
}
