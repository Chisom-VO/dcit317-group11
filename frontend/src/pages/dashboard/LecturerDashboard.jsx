import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { isSupabaseConfigured } from '../../lib/supabaseClient.js'
import { getLecturerDashboardStats } from '../../services/dashboard.js'

const formatStat = (value, loading) => {
  if (loading) return '…'
  return value === null || value === undefined ? '—' : value
}

export default function LecturerDashboard() {
  const { user, profile } = useAuth()
  const displayName = profile?.full_name || 'Lecturer'

  const [stats, setStats] = useState({
    awaitingReview: null,
    myCourses: null,
    verifiedResources: null,
  })
  const [loadingStats, setLoadingStats] = useState(Boolean(isSupabaseConfigured && user?.id))

  useEffect(() => {
    if (!isSupabaseConfigured || !user?.id) {
      setLoadingStats(false)
      return
    }

    let active = true
    setLoadingStats(true)

    getLecturerDashboardStats(profile)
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
          <h1 style={{ margin: '0 0 0.25rem' }}>Lecturer dashboard: {displayName}</h1>
          <p className="muted" style={{ margin: 0 }}>
            Review student submissions, manage course materials, and publish verified notes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className="btn" to="/verify">Review pending uploads</Link>
          <Link className="btn secondary" to="/upload">Upload a resource</Link>
        </div>
      </header>

      <section className="grid">
        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>Awaiting review</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--gold)' }}>
            {formatStat(stats.awaitingReview, loadingStats)}
          </h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Student uploads queued for lecturer verification.
          </p>
        </div>

        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>My courses</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--navy)' }}>
            {formatStat(stats.myCourses, loadingStats)}
          </h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Courses assigned to your department and account.
          </p>
        </div>

        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>Verified resources</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--success)' }}>
            {formatStat(stats.verifiedResources, loadingStats)}
          </h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Total notes, slides, and past questions approved.
          </p>
        </div>
      </section>

      <section className="card">
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.2rem' }}>Quick actions</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className="btn secondary" to="/verify">Open verification queue</Link>
          <Link className="btn secondary" to="/courses">View course catalogue</Link>
          <Link className="btn secondary" to="/search">Search resources</Link>
        </div>
      </section>
    </div>
  )
}