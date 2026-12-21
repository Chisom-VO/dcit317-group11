// Wrap routes that need a login (and optionally a specific role).
// See App.jsx for how it's used.
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ role }) {
  const { user, role: userRole, loading } = useAuth()

  if (loading) return <p>Loading…</p>
  if (!user) return <Navigate to="/login" replace />
  if (role && userRole !== role) return <p>Only {role}s can see this page.</p>
  return <Outlet />
}
