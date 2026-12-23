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
    department: 'Computer Science',
    level: 'Level 300',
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
      await signUp({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        role: form.role,
      })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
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
            <p className="figma-kicker">JOIN THE LIBRARY</p>
            <h1>Create your account</h1>
            <p className="figma-subcopy">Use your university email to set up your account.</p>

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
                  placeholder="name@st.ug.edu.gh"
                  value={form.email}
                  onChange={update('email')}
                  required
                />
              </div>

              <div className="figma-two-col">
                <div className="field">
                  <label htmlFor="signup-dept">Department</label>
                  <select id="signup-dept" value={form.department} onChange={update('department')}>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Mathematics">Mathematics</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="signup-level">Academic level</label>
                  <select id="signup-level" value={form.level} onChange={update('level')}>
                    <option value="Level 100">Level 100</option>
                    <option value="Level 200">Level 200</option>
                    <option value="Level 300">Level 300</option>
                    <option value="Level 400">Level 400</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="signup-role">Role</label>
                <select id="signup-role" value={form.role} onChange={update('role')}>
                  <option value="student">Student</option>
                  <option value="lecturer">Lecturer</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="signup-password">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={update('password')}
                  minLength={6}
                  required
                />
              </div>

              {error && <p className="auth-error">{error}</p>}

              <button className="btn figma-full-btn" type="submit" disabled={loading}>
                {loading ? 'Creating account…' : 'Create account →'}
              </button>
            </form>

            <p className="auth-footer">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}