import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export default function StudentDashboard() {
  const { profile } = useAuth()
  return (
    <>
      <h1>Welcome{profile?.full_name ? `, ${profile.full_name}` : ''}</h1>
      <div className="grid">
        <div className="placeholder">TODO: My courses (saved/bookmarked courses)</div>
        <div className="placeholder">TODO: Recently added resources for my level</div>
        <div className="placeholder">TODO: My uploads and their review status</div>
      </div>
      <p><Link className="btn" to="/upload">Upload a resource</Link></p>
    </>
  )
}
