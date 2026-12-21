// FEATURE: Auth (sign up with student or lecturer role). Owner: frontend.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signUp } from '../../services/auth.js'
import SetupNotice from '../../components/SetupNotice.jsx'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'student' })
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await signUp(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <SetupNotice />
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Full name" value={form.fullName} onChange={update('fullName')} required />
        <input type="email" placeholder="University email" value={form.email} onChange={update('email')} required />
        <input type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={update('password')} minLength={6} required />
        <select value={form.role} onChange={update('role')}>
          <option value="student">I'm a student</option>
          <option value="lecturer">I'm a lecturer</option>
        </select>
        {/* TODO (team decision): how do we stop students picking "lecturer"?
            Option: backend sets lecturer role manually, or only allow staff email domains. */}
        {error && <p className="notice">{error}</p>}
        <button className="btn" type="submit">Sign up</button>
      </form>
    </>
  )
}
