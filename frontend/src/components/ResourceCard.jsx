import { Link } from 'react-router-dom'

// One resource (PDF, slides, past question) in a list.
// TODO (frontend): show file size, uploader, and a "verified" badge.
export default function ResourceCard({ resource }) {
  return (
    <div className="card">
      <h3><Link to={`/resources/${resource.id}`}>{resource.title}</Link></h3>
      <p className="muted">
        {resource.course_code} · {resource.resource_type}
        {resource.status === 'verified' ? ' · ✔ Verified' : ' · Pending review'}
      </p>
    </div>
  )
}
