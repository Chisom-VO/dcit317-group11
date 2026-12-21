import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export default function LecturerDashboard() {
  const { profile } = useAuth()
  return (
    <>
      <h1>Lecturer dashboard{profile?.full_name ? `: ${profile.full_name}` : ''}</h1>
      <div className="grid">
        <div className="placeholder">TODO: Number of uploads waiting for review</div>
        <div className="placeholder">TODO: My courses and their resources</div>
        <div className="placeholder">TODO: Download stats (optional)</div>
      </div>
      <p>
        <Link className="btn" to="/verify">Review pending uploads</Link>{' '}
        <Link className="btn secondary" to="/upload">Upload a resource</Link>
      </p>
    </>
  )
}
