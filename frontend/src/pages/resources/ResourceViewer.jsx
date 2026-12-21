// FEATURE: View + download one resource. Owner: frontend.
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getResource, getDownloadUrl } from '../../services/resources.js'
import { useLowBandwidth } from '../../context/LowBandwidthContext.jsx'

const toMB = (bytes) => (bytes ? `${(bytes / 1_000_000).toFixed(1)} MB` : '?')

export default function ResourceViewer() {
  const { resourceId } = useParams()
  const { lowBandwidth } = useLowBandwidth()
  const [resource, setResource] = useState(null)

  useEffect(() => {
    getResource(resourceId).then(setResource).catch(console.error)
  }, [resourceId])

  async function handleDownload() {
    const url = await getDownloadUrl(resource, { lowBandwidth })
    if (url) window.open(url, '_blank')
    else alert('Downloads work once Supabase is connected.')
  }

  if (!resource) return <p>Loading…</p>

  const size = lowBandwidth && resource.compressed_size_bytes
    ? resource.compressed_size_bytes
    : resource.file_size_bytes

  return (
    <>
      <h1>{resource.title}</h1>
      <p className="muted">{resource.course_code} · {resource.resource_type}</p>
      <button className="btn" onClick={handleDownload}>
        Download ({toMB(size)}{lowBandwidth && resource.compressed_size_bytes ? ', compressed' : ''})
      </button>
      {lowBandwidth ? (
        <p className="muted">Preview hidden in data saver mode.</p>
      ) : (
        <div className="placeholder" style={{ marginTop: '1rem', minHeight: 300 }}>
          TODO: PDF preview. Simplest option: an &lt;iframe&gt; with the signed URL.
        </div>
      )}
    </>
  )
}
