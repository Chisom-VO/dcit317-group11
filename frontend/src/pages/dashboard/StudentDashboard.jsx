import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { isSupabaseConfigured } from '../../lib/supabaseClient.js'
import { getStudentDashboardStats } from '../../services/dashboard.js'
import { signOut } from '../../services/auth.js'

const formatStat = (value, loading) => {
  if (loading) return '…'
  return value === null || value === undefined ? '—' : value
}

const SAMPLE_RECENT = [
  { title: 'Requirements Engineering — Lecture Notes', meta: 'DCIT317 · PDF · 18 Dec', status: 'Verified' },
  { title: 'Relational Models and SQL', meta: 'DCIT301 · PPTX · 15 Dec', status: 'Verified' },
  { title: 'Data Structures — Past Questions', meta: 'DCIT202 · PDF · 12 Dec', status: 'Verified' },
]

const SAMPLE_COURSES = [
  { code: 'DCIT317', name: 'Software Engineering' },
  { code: 'DCIT301', name: 'Database Systems' },
  { code: 'DCIT202', name: 'Mobile Application Development' },
  { code: 'DCIT101', name: 'Introduction to Computer Science' },
]

export default function StudentDashboard() {
  const navigate = useNavigate()
  const { user, profile } = useAuth()
  const displayName = profile?.full_name || 'Ama Mensah'
  const firstName = displayName.split(' ')[0] || 'Student'
  const department = profile?.department || 'Computer Science'
  const level = profile?.level || 'Level 300'

  const [query, setQuery] = useState('')
  const [stats, setStats] = useState({
    savedCourses: null,
    recentResources: null,
    myUploads: null,
  })
  const [loadingStats, setLoadingStats] = useState(Boolean(isSupabaseConfigured && user?.id))

  useEffect(() => {
    if (!isSupabaseConfigured || !user?.id) {
      setLoadingStats(false)
      return
    }
    let active = true
    setLoadingStats(true)
    getStudentDashboardStats(user.id, profile)
      .then((nextStats) => {
        if (active) setStats(nextStats)
      })
      .finally(() => {
        if (active) setLoadingStats(false)
      })
    return () => {
      active = false
    }
  }, [user?.id, profile])

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SAMPLE_COURSES
    return SAMPLE_COURSES.filter(
      (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q),
    )
  }, [query])

  function handleSearchSubmit(e) {
    e.preventDefault()
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search')
  }

  return (
    <div className="figma-dash-shell">
      <aside className="figma-sidebar">
        <div className="figma-sidebar-brand">
          <strong>CAMPUS HUB</strong>
          <small>UNIVERSITY PORTAL</small>
        </div>
        <p className="figma-nav-label">STUDENT WORKSPACE</p>
        <nav className="figma-side-nav">
          <Link to="/dashboard" className="is-active">Dashboard</Link>
          <Link to="/courses">Course repository</Link>
          <Link to="/search">Resource search</Link>
          <Link to="/upload">Upload resource</Link>
        </nav>
        <div className="figma-sidebar-footer">
          <button type="button" className="figma-signout-btn" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="figma-dash-main">
        <header className="figma-topbar">
          <div>
            <small className="figma-eyebrow-dark">CAMPUS HUB</small>
            <strong>Student dashboard</strong>
          </div>
          <div className="figma-user-pill">
            <span>{displayName}</span>
            <small>Student · {level}</small>
          </div>
        </header>

        <section className="figma-welcome-banner">
          <div className="figma-welcome-copy">
            <span className="figma-semester-tag">SEMESTER 1 / 2026-27</span>
            <h1>Welcome back, {firstName}.</h1>
            <p>Pick up where you left off or find something new for your next class.</p>
            <form className="figma-banner-search" onSubmit={handleSearchSubmit}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by course code or title"
              />
              <button type="submit">→</button>
            </form>
          </div>
          <div className="figma-space-card">
            <small>YOUR ACADEMIC SPACE</small>
            <strong>{department}</strong>
            <span>{level} · Semester 1</span>
          </div>
        </section>

        <section className="figma-quick-grid">
          <Link to="/courses" className="figma-quick-card">
            <strong>Browse courses</strong>
            <span>Find materials by course →</span>
          </Link>
          <Link to="/search" className="figma-quick-card">
            <strong>Lecture notes</strong>
            <span>See verified reading material →</span>
          </Link>
          <Link to="/upload" className="figma-quick-card">
            <strong>Share a resource</strong>
            <span>Submit notes or past questions →</span>
          </Link>
        </section>

        <section className="figma-two-panels">
          <div className="figma-panel">
            <div className="figma-panel-head">
              <div>
                <h2>Recently uploaded</h2>
                <p>
                  The latest verified materials.
                  {stats.myUploads !== null && ` · My uploads: ${formatStat(stats.myUploads, loadingStats)}`}
                </p>
              </div>
              <Link to="/search" className="figma-pill-link">View all →</Link>
            </div>
            <ul className="figma-list">
              {SAMPLE_RECENT.map((item) => (
                <li key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.meta}</small>
                  </div>
                  <span className="figma-badge-verified">{item.status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="figma-panel">
            <div className="figma-panel-head">
              <div>
                <h2>Available courses</h2>
                <p>
                  Browse the course collections.
                  {stats.savedCourses !== null && ` · Saved: ${formatStat(stats.savedCourses, loadingStats)}`}
                </p>
              </div>
              <Link to="/courses" className="figma-pill-link">Repository →</Link>
            </div>
            <ul className="figma-list">
              {filteredCourses.map((course) => (
                <li key={course.code}>
                  <div>
                    <span className="figma-code-tag">{course.code}</span>
                    <strong>{course.name}</strong>
                  </div>
                  <Link to="/courses" className="figma-row-arrow">→</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}