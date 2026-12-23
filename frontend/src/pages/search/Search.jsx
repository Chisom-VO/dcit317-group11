// FEATURE: Search by course code or title, with filters. Owner: frontend.
import { useEffect, useState } from 'react'
import { searchResources } from '../../services/search.js'
import { listCourses } from '../../services/courses.js'
import ResourceCard from '../../components/ResourceCard.jsx'
import './Search.css'

const noFilters = { department: '', level: '', semester: '', type: '' }

export default function Search() {
  const [term, setTerm] = useState('')
  const [filters, setFilters] = useState(noFilters)
  const [departments, setDepartments] = useState([])
  const [results, setResults] = useState(null) // null means "still loading"
  const [failed, setFailed] = useState(false)

  // Fill the department list once, from the courses that exist.
  useEffect(() => {
    listCourses()
      .then((courses) => setDepartments([...new Set(courses.map((c) => c.department))].sort()))
      .catch(() => setDepartments([]))
  }, [])

  // Search again whenever the text or a filter changes.
  useEffect(() => {
    let outdated = false
    // Wait until typing pauses, so we don't send a request for every letter.
    const timer = setTimeout(() => {
      searchResources(term, filters)
        .then((data) => {
          if (outdated) return
          setResults(data)
          setFailed(false)
        })
        .catch(() => {
          if (!outdated) setFailed(true)
        })
    }, 300)

    return () => {
      outdated = true
      clearTimeout(timer)
    }
  }, [term, filters])

  const setFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value })

  function clearAll() {
    setTerm('')
    setFilters(noFilters)
  }

  return (
    <>
      <h1>Search</h1>
      <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          className="search-term"
          type="search"
          aria-label="Course code or title"
          placeholder="Course code or title, e.g. DCIT317"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <select name="department" aria-label="Department" value={filters.department} onChange={setFilter}>
          <option value="">All departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select name="level" aria-label="Level" value={filters.level} onChange={setFilter}>
          <option value="">All levels</option>
          {[100, 200, 300, 400].map((l) => <option key={l} value={l}>Level {l}</option>)}
        </select>
        <select name="semester" aria-label="Semester" value={filters.semester} onChange={setFilter}>
          <option value="">Both semesters</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
        </select>
        <select name="type" aria-label="Type" value={filters.type} onChange={setFilter}>
          <option value="">All types</option>
          <option value="notes">Notes</option>
          <option value="slides">Slides</option>
          <option value="past_question">Past questions</option>
        </select>
        <button type="button" className="btn secondary" onClick={clearAll}>Clear</button>
      </form>

      {failed && <p role="alert">Search failed. Check your connection and try again.</p>}
      {!failed && results === null && <p className="muted">Searching…</p>}
      {!failed && results && (
        <>
          <p className="muted" aria-live="polite">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>
          <div className="grid">
            {results.map((r) => <ResourceCard key={r.id} resource={r} />)}
          </div>
        </>
      )}
    </>
  )
}
