// FEATURE: Course-code repository (browse by department / level / semester). Owner: frontend.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listCourses } from '../../services/courses.js'
import SetupNotice from '../../components/SetupNotice.jsx'

export default function BrowseCourses() {
  const [filters, setFilters] = useState({ department: '', level: '', semester: '' })
  const [courses, setCourses] = useState([])

  useEffect(() => {
    listCourses(filters).then(setCourses).catch(console.error)
  }, [filters])

  const update = (field) => (e) => setFilters({ ...filters, [field]: e.target.value })

  return (
    <>
      <SetupNotice />
      <h1>Courses</h1>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {/* TODO: load the department list from the database instead of hard-coding */}
        <select value={filters.department} onChange={update('department')}>
          <option value="">All departments</option>
          <option>Computer Science</option>
        </select>
        <select value={filters.level} onChange={update('level')}>
          <option value="">All levels</option>
          {[100, 200, 300, 400].map((l) => <option key={l} value={l}>Level {l}</option>)}
        </select>
        <select value={filters.semester} onChange={update('semester')}>
          <option value="">Both semesters</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
        </select>
      </div>
      <div className="grid">
        {courses.map((c) => (
          <div className="card" key={c.code}>
            <h3><Link to={`/courses/${c.code}`}>{c.code}</Link></h3>
            <p>{c.title}</p>
            <p className="muted">Level {c.level} · Semester {c.semester}</p>
          </div>
        ))}
        {courses.length === 0 && <p className="muted">No courses match these filters.</p>}
      </div>
    </>
  )
}
