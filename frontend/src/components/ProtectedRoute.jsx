// Wrap routes that need a login (and optionally a specific role).
// See App.jsx for how it's used.
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ role }) {
  const { user, role: userRole, loading, profileError } = useAuth()
  const location = useLocation()

  if (loading) return <p>Loading…</p>

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (role && userRole !== role) {
    return (
      <section>
        <p>
          {profileError
            ? 'We could not verify your account role right now.'
            : `Only ${role}s can see this page.`}
        </p>
        <Link to="/dashboard">Back to dashboard</Link>
      </section>
    )
  }

  return <Outlet />
}