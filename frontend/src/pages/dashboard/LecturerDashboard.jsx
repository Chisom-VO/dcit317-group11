import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export default function LecturerDashboard() {
  const { profile } = useAuth()
  const displayName = profile?.full_name || 'Lecturer'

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
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--gold)' }}>—</h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Student uploads queued for lecturer verification.
          </p>
        </div>

        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>My courses</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--navy)' }}>—</h2>
          <p className="muted" style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            Courses assigned to your department and account.
          </p>
        </div>

        <div className="card">
          <p className="muted" style={{ margin: '0 0 0.35rem', fontSize: '0.9rem' }}>Verified resources</p>
          <h2 style={{ margin: 0, fontSize: '1.75rem', color: 'var(--success)' }}>—</h2>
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