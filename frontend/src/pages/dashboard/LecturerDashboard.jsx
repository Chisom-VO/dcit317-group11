import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { isSupabaseConfigured } from '../../lib/supabaseClient.js'
import { getLecturerDashboardStats } from '../../services/dashboard.js'
import { signOut } from '../../services/auth.js'

const formatStat = (value, loading) => {
  if (loading) return '…'
  return value === null || value === undefined ? '—' : value
}

export default function LecturerDashboard() {
  const { user, profile } = useAuth()
  const displayName = profile?.full_name || 'Dr. E. Boateng'
  const department = (profile?.department || 'Computer Science').toUpperCase()

  const [stats, setStats] = useState({
    awaitingReview: null,
    myCourses: null,
    verifiedResources: null,
  })
  const [loadingStats, setLoadingStats] = useState(Boolean(isSupabaseConfigured && user?.id))
  const [approvedBanner, setApprovedBanner] = useState(false)
  const [pendingReviewed, setPendingReviewed] = useState(false)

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

  const pendingCount =
    stats.awaitingReview !== null
      ? stats.awaitingReview
      : pendingReviewed
        ? 0
        : 1

  const verifiedCount =
    stats.verifiedResources !== null
      ? stats.verifiedResources
      : pendingReviewed
        ? 25
        : 24

  const rejectedCount = stats.myCourses !== null ? stats.myCourses : 3

  function handleQuickApprove() {
    setPendingReviewed(true)
    setApprovedBanner(true)
  }

  return (
    <div className="figma-dash-shell">
      <aside className="figma-sidebar">
        <div className="figma-sidebar-brand">
          <strong>CAMPUS HUB</strong>
          <small>UNIVERSITY PORTAL</small>
        </div>
        <p className="figma-nav-label">LECTURER WORKSPACE</p>
        <nav className="figma-side-nav">
          <Link to="/dashboard" className="is-active">Dashboard</Link>
          <Link to="/verify">Review queue</Link>
          <Link to="/courses">Course repository</Link>
          <Link to="/search">Resource search</Link>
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
            <small className="figma-eyebrow-dark">ACADEMIC WORKSPACE</small>
            <strong>Lecturer dashboard</strong>
          </div>
          <div className="figma-user-pill">
            <span>{displayName}</span>
            <small>Lecturer</small>
          </div>
        </header>

        <section className="figma-lec-head">
          <small className="figma-eyebrow-dark">LECTURER WORKSPACE / {department}</small>
          <h1>Lecturer dashboard</h1>
          <p>Welcome, {displayName}. Review student submissions and keep the resource library accurate.</p>
        </section>

        {approvedBanner && (
          <div className="figma-banner-approved" role="status">
            Resource approved. It is now visible in the course library.
          </div>
        )}

        <section className="figma-kpi-grid">
          <div className="figma-kpi-card">
            <span>Pending submissions</span>
            <strong>{formatStat(pendingCount, loadingStats)}</strong>
          </div>
          <div className="figma-kpi-card">
            <span>Verified resources</span>
            <strong>{formatStat(verifiedCount, loadingStats)}</strong>
          </div>
          <div className="figma-kpi-card">
            <span>Rejected submissions</span>
            <strong>{formatStat(rejectedCount, loadingStats)}</strong>
          </div>
        </section>

        <section className="figma-panel">
          <div className="figma-panel-head">
            <h2>Pending submissions</h2>
          </div>
          {pendingReviewed ? (
            <p className="muted">You&apos;re all caught up. There are no pending submissions.</p>
          ) : (
            <div className="figma-pending-row">
              <div>
                <strong>Use Cases &amp; User Stories Workshop</strong>
                <small>DCIT317 · Ama Mensah · PDF · 1.6 MB</small>
              </div>
              <div className="figma-row-actions">
                <span className="figma-badge-pending">Pending review</span>
                <Link to="/verify" className="btn">Review submission →</Link>
                <button type="button" className="btn secondary" onClick={handleQuickApprove}>
                  Mark approved
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="figma-two-panels">
          <div className="figma-panel">
            <h2>Verified resources</h2>
            <ul className="figma-list">
              {pendingReviewed && (
                <li>
                  <div>
                    <strong>Use Cases &amp; User Stories Workshop</strong>
                    <small>DCIT317 · Approved today</small>
                  </div>
                  <span className="figma-badge-verified">Verified</span>
                </li>
              )}
              <li>
                <div>
                  <strong>Requirements Engineering — Lecture Notes</strong>
                  <small>DCIT317 · 18 Dec 2026</small>
                </div>
                <span className="figma-badge-verified">Verified</span>
              </li>
              <li>
                <div>
                  <strong>Relational Models and SQL</strong>
                  <small>DCIT301 · 15 Dec 2026</small>
                </div>
                <span className="figma-badge-verified">Verified</span>
              </li>
            </ul>
          </div>

          <div className="figma-panel">
            <h2>Rejected submissions</h2>
            <ul className="figma-list">
              <li>
                <div>
                  <strong>Database Revision Pack</strong>
                  <small>DCIT301 · 09 Dec 2026</small>
                </div>
                <span className="figma-badge-rejected">Rejected</span>
              </li>
              <li>
                <div>
                  <strong>Tutorial Worksheet Scan</strong>
                  <small>DCIT101 · 04 Dec 2026</small>
                </div>
                <span className="figma-badge-rejected">Rejected</span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}