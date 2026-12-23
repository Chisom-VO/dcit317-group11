// FEATURE: Auth (login). Owner: frontend.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../../services/auth.js'
import SetupNotice from '../../components/SetupNotice.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [roleTab, setRoleTab] = useState('student') // 'student' | 'lecturer'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const isLecturer = roleTab === 'lecturer'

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
    <div className="figma-auth-shell">
      <header className="figma-auth-topbar">
        <Link to="/" className="figma-brand-lockup">
          <span className="figma-brand-badge">CH</span>
          <span>
            <strong>CAMPUS HUB</strong>
            <small>E-LEARNING RESOURCE HUB</small>
          </span>
        </Link>
        <Link to="/" className="figma-ghost-btn">Back to home</Link>
      </header>

      <div className="figma-auth-grid">
        <aside className="figma-auth-navy">
          <div className="figma-navy-icon">🎓</div>
          <p className="figma-eyebrow">CAMPUS HUB / UNIVERSITY PORTAL</p>
          <h2>The campus library,<br />wherever you learn.</h2>
          <p>
            Discover trusted resources, share what you know, and make learning easier for the whole university.
          </p>
          <ul className="figma-feature-list">
            <li>Course materials in one place</li>
            <li>Lecturer-reviewed submissions</li>
            <li>Downloads designed for limited data</li>
          </ul>
        </aside>

        <section className="figma-auth-form-pane">
          <div className="figma-auth-card">
            <SetupNotice />
            <p className="figma-kicker">WELCOME TO CAMPUS HUB</p>
            <h1>Sign in to Campus Hub</h1>
            <p className="figma-subcopy">
              {isLecturer
                ? 'Review and verify resources for your department.'
                : 'Use your university account to access course resources.'}
            </p>

            <div className="figma-role-toggle" role="tablist" aria-label="Account role">
              <button
                type="button"
                role="tab"
                aria-selected={!isLecturer}
                className={!isLecturer ? 'is-active' : ''}
                onClick={() => setRoleTab('student')}
              >
                Student
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isLecturer}
                className={isLecturer ? 'is-active' : ''}
                onClick={() => setRoleTab('lecturer')}
              >
                Lecturer
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="login-email">University email</label>
                <input
                  id="login-email"
                  type="email"
                  placeholder={isLecturer ? 'e.boateng@ug.edu.gh' : 'ama.mensah@st.ug.edu.gh'}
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
                  placeholder="••••••••••••"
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

              <button className="btn figma-full-btn" type="submit" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in →'}
              </button>
            </form>

            <p className="auth-footer">
              New to Campus Hub? <Link to="/signup">Create an account</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}