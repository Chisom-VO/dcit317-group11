// FEATURE: Resources for one course (e.g. /courses/DCIT317). Owner: frontend.
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { listResourcesForCourse } from '../../services/resources.js'
import ResourceCard from '../../components/ResourceCard.jsx'

export default function CourseResources() {
  const { courseCode } = useParams()
  const [resources, setResources] = useState([])

  useEffect(() => {
    listResourcesForCourse(courseCode).then(setResources).catch(console.error)
  }, [courseCode])

  return (
    <>
      <h1>{courseCode}</h1>
      {/* TODO: tabs or filter for Notes / Slides / Past questions */}
      <div className="grid">
        {resources.map((r) => <ResourceCard key={r.id} resource={r} />)}
        {resources.length === 0 && <p className="muted">No resources yet for this course.</p>}
      </div>
    </>
  )
}
