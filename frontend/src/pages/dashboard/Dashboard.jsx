// FEATURE: Dashboard. Shows a different dashboard for students and lecturers. Owner: frontend.
import { useAuth } from '../../context/AuthContext.jsx'
import StudentDashboard from './StudentDashboard.jsx'
import LecturerDashboard from './LecturerDashboard.jsx'

export default function Dashboard() {
  const { role } = useAuth()
  return role === 'lecturer' ? <LecturerDashboard /> : <StudentDashboard />
}
