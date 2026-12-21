// FEATURE: Auth (login). Owner: frontend.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../../services/auth.js'
import SetupNotice from '../../components/SetupNotice.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await signIn({ email, password })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <SetupNotice />
      <h1>Log in</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="University email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="notice">{error}</p>}
        <button className="btn" type="submit">Log in</button>
      </form>
      <p>No account? <Link to="/signup">Sign up</Link></p>
      {/* TODO: "Forgot password" link (supabase.auth.resetPasswordForEmail) */}
    </>
  )
}
