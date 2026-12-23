// FEATURE: Auth (login). Owner: frontend.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../../services/auth.js'
import SetupNotice from '../../components/SetupNotice.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    try {
      await signIn({ email, password })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleForgotPassword() {
    setError('')
    if (!email.trim()) {
      setError('Enter your university email first so we know where to send the reset link.')
      return
    }
    setInfo('Password reset flow will connect once Supabase auth emails are enabled.')
  }

  return (
    <div className="auth-page">
      <aside className="auth-hero">
        <div className="auth-brand">
          Campus <span>Learning Hub</span>
        </div>

        <div>
          <h2>Your campus.<br />Your resources.</h2>
          <p>
            One organised place for notes, past questions and course materials.
          </p>
        </div>

        <div className="auth-tagline-card">
          <strong>LEARN • SHARE • SUCCEED</strong>
          <span>Find the right material for your next class.</span>
        </div>
      </aside>

      <section className="auth-panel">
        <div className="auth-card">
          <SetupNotice />
          <h1>Welcome back</h1>
          <p className="auth-subtitle">Sign in to access your academic resources.</p>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="student@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="auth-row">
              <button type="button" className="link-btn" onClick={handleForgotPassword}>
                Forgot password?
              </button>
            </div>

            {error && <p className="auth-error">{error}</p>}
            {info && <p className="auth-success">{info}</p>}

            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="auth-footer">
            New to Campus Hub? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </div>
  )
}