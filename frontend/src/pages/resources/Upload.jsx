// FEATURE: Upload a PDF or slide deck. Owner: frontend.
// Uploads go in as "pending" until a lecturer verifies them.
import { useState } from 'react'

const MAX_SIZE_MB = 20
const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
]

export default function Upload() {
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

  function handleFile(e) {
    const chosen = e.target.files[0]
    setError('')
    if (!chosen) return
    if (!ALLOWED_TYPES.includes(chosen.type)) return setError('Only PDF or PowerPoint files are allowed.')
    if (chosen.size > MAX_SIZE_MB * 1_000_000) return setError(`Max file size is ${MAX_SIZE_MB} MB.`)
    setFile(chosen)
  }

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: call uploadResource() from services/resources.js with the form values.
    alert(`Upload not wired up yet. Selected: ${file?.name}`)
  }

  return (
    <>
      <h1>Upload a resource</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title, e.g. Week 3 Slides" required />
        {/* TODO: course dropdown loaded from listCourses() */}
        <select required defaultValue="">
          <option value="" disabled>Choose course</option>
          <option value="DCIT317">DCIT317</option>
        </select>
        <select required defaultValue="notes">
          <option value="notes">Lecture notes</option>
          <option value="slides">Slides</option>
          <option value="past_question">Past question</option>
        </select>
        <input type="file" accept=".pdf,.ppt,.pptx" onChange={handleFile} required />
        {error && <p className="notice">{error}</p>}
        <button className="btn" type="submit" disabled={!file}>Upload</button>
      </form>
    </>
  )
}
