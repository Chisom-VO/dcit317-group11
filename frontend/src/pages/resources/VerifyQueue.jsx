// FEATURE: Lecturer verification queue. Lecturers approve or reject pending uploads. Owner: frontend.
import { useEffect, useState } from 'react'
import { listPendingResources } from '../../services/resources.js'

export default function VerifyQueue() {
  const [pending, setPending] = useState([])

  useEffect(() => {
    listPendingResources().then(setPending).catch(console.error)
  }, [])

  return (
    <>
      <h1>Pending uploads</h1>
      {pending.length === 0 && <p className="muted">Nothing waiting for review.</p>}
      {pending.map((r) => (
        <div className="card" key={r.id} style={{ marginBottom: '0.75rem' }}>
          <h3>{r.title}</h3>
          <p className="muted">{r.course_code} · {r.resource_type}</p>
          {/* TODO: call reviewResource(r.id, 'verified' | 'rejected', user.id) and refresh the list */}
          <button className="btn" disabled>Approve</button>{' '}
          <button className="btn secondary" disabled>Reject</button>
        </div>
      ))}
    </>
  )
}
