import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import LowBandwidthToggle from './LowBandwidthToggle.jsx'
import { signOut } from '../services/auth.js'

export default function Navbar() {
  const { user, role } = useAuth()

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Campus Hub</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/search">Search</Link>
      {user && <Link to="/upload">Upload</Link>}
      {role === 'lecturer' && <Link to="/verify">Verify</Link>}
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <button className="btn secondary" onClick={signOut}>Log out</button>
        </>
      ) : (
        <Link to="/login">Log in</Link>
      )}
      <LowBandwidthToggle />
    </nav>
  )
}
