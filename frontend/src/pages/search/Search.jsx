// FEATURE: Search by course code or title. Owner: frontend.
import { useState } from 'react'
import { searchResources } from '../../services/search.js'
import ResourceCard from '../../components/ResourceCard.jsx'

export default function Search() {
  const [term, setTerm] = useState('')
  const [results, setResults] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setResults(await searchResources(term))
  }

  return (
    <>
      <h1>Search</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', maxWidth: 'none' }}>
        <input
          style={{ flex: 1 }}
          placeholder="Course code or title, e.g. DCIT317 or past questions"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <button className="btn" type="submit">Search</button>
      </form>
      {/* TODO: filters (department, level, type) next to the search box */}
      <div className="grid" style={{ marginTop: '1rem' }}>
        {results?.map((r) => <ResourceCard key={r.id} resource={r} />)}
        {results?.length === 0 && <p className="muted">No results.</p>}
      </div>
    </>
  )
}
