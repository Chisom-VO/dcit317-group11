import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { isSupabaseConfigured } from '../../lib/supabaseClient.js'
import { getStudentDashboardStats } from '../../services/dashboard.js'

const formatStat = (value, loading) => {
  if (loading) return '…'
  return value === null || value === undefined ? '—' : value
}

export default function StudentDashboard() {
  const { user, profile } = useAuth()
  const displayName = profile?.full_name || 'Student'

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

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <header className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <h1 style={{ margin: '0 0 0.25rem' }}>Welcome, {displayName}</h1>
          <p className="muted" style={{ margin: 0 }}>
            Access your saved courses, recent uploads, and verified study materials.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className="btn secondary" to="/courses">Browse courses</Link>
          <Link className="btn" to="/upload">Upload a resource</Link>
        </div>
      </header>

      <section className="grid">
        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>Saved courses</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--navy)' }}>
            {formatStat(stats.savedCourses, loadingStats)}
          </h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Bookmark courses from the Courses page to pin them here.
          </p>
        </div>

        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>Recent resources</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--primary)' }}>
            {formatStat(stats.recentResources, loadingStats)}
          </h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            New lecture notes and past questions for your level will show up here.
          </p>
        </div>

        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>My uploads</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--success)' }}>
            {formatStat(stats.myUploads, loadingStats)}
          </h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Track pending and lecturer-verified submissions.
          </p>
        </div>
      </section>

      <section className="card">
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.2rem' }}>Quick actions</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className="btn secondary" to="/search">Search notes & past questions</Link>
          <Link className="btn secondary" to="/courses">Explore departments</Link>
          <Link className="btn secondary" to="/upload">Share a PDF</Link>
        </div>
      </section>
    </div>
  )
}