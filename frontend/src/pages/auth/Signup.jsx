// FEATURE: Auth (sign up with student or lecturer role). Owner: frontend.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signUp } from '../../services/auth.js'
import SetupNotice from '../../components/SetupNotice.jsx'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'student',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signUp(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <aside className="auth-hero">
        <div className="auth-brand">
          Campus <span>Learning Hub</span>
        </div>

        <div>
          <h2>Join your<br />academic hub.</h2>
          <p>
            Share lecture notes, browse past questions, and stay organised by course code.
          </p>
        </div>

        <div className="auth-tagline-card">
          <strong>LEARN • SHARE • SUCCEED</strong>
          <span>Built for low-bandwidth campus access.</span>
        </div>
      </aside>

      <section className="auth-panel">
        <div className="auth-card">
          <SetupNotice />
          <h1>Create an account</h1>
          <p className="auth-subtitle">Choose your role and start using Campus Hub.</p>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="signup-name">Full name</label>
              <input
                id="signup-name"
                placeholder="e.g. Ama Mensah"
                value={form.fullName}
                onChange={update('fullName')}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="signup-email">University email</label>
              <input
                id="signup-email"
                type="email"
                placeholder="student@university.edu"
                value={form.email}
                onChange={update('email')}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={update('password')}
                minLength={6}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="signup-role">I am a...</label>
              <select id="signup-role" value={form.role} onChange={update('role')}>
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
              </select>
              <small className="muted">
                Note: Lecturer accounts may require staff email verification once backend rules are live.
              </small>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  )
}