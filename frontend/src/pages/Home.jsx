import { Link } from 'react-router-dom'
import SetupNotice from '../components/SetupNotice.jsx'

export default function Home() {
  return (
    <>
      <SetupNotice />
      <h1>Campus E-Learning &amp; Resource Sharing Hub</h1>
      <p>Lecture notes, slides and past questions for every course, in one place.</p>
      <p>
        <Link className="btn" to="/courses">Browse courses</Link>{' '}
        <Link className="btn secondary" to="/search">Search</Link>
      </p>
      <div className="grid">
        <div className="card"><h3>Course-code indexing</h3><p className="muted">Find materials by department, level and semester.</p></div>
        <div className="card"><h3>Verified uploads</h3><p className="muted">Lecturers check notes and past papers before they go live.</p></div>
        <div className="card"><h3>Data saver</h3><p className="muted">Turn on "Data saver" to download smaller, compressed PDFs.</p></div>
      </div>
    </>
  )
}
