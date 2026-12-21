// RESOURCES: upload, list, download and lecturer verification of PDFs/slides.
import { supabase } from '../lib/supabaseClient.js'
import { sampleResources } from './sampleData.js'

const ORIGINALS_BUCKET = 'resources'            // full-quality files
const COMPRESSED_BUCKET = 'resources-compressed' // smaller copies for low-bandwidth mode

export async function listResourcesForCourse(courseCode) {
  if (!supabase) return sampleResources.filter((r) => r.course_code === courseCode)
  const { data, error } = await supabase
    .from('resources_view')
    .select('*')
    .eq('course_code', courseCode)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function getResource(resourceId) {
  if (!supabase) return sampleResources.find((r) => r.id === resourceId) ?? null
  const { data, error } = await supabase.from('resources_view').select('*').eq('id', resourceId).single()
  if (error) throw error
  return data
}

// TODO (frontend): call this from Upload.jsx.
// TODO (backend): check the storage policy allows logged-in users to upload.
export async function uploadResource({ file, courseId, title, resourceType, userId }) {
  if (!supabase) throw new Error('Supabase is not configured yet')
  const path = `${courseId}/${Date.now()}-${file.name}`
  const { error: uploadError } = await supabase.storage.from(ORIGINALS_BUCKET).upload(path, file)
  if (uploadError) throw uploadError

  const { data, error } = await supabase
    .from('resources')
    .insert({
      course_id: courseId,
      title,
      resource_type: resourceType,
      file_path: path,
      file_size_bytes: file.size,
      uploaded_by: userId,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

// Returns a temporary download link. In low-bandwidth mode, uses the compressed
// copy when one exists.
export async function getDownloadUrl(resource, { lowBandwidth = false } = {}) {
  if (!supabase) return null
  const useCompressed = lowBandwidth && resource.compressed_file_path
  const bucket = useCompressed ? COMPRESSED_BUCKET : ORIGINALS_BUCKET
  const path = useCompressed ? resource.compressed_file_path : resource.file_path
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 10)
  if (error) throw error
  return data.signedUrl
}

// LECTURER VERIFICATION
export async function listPendingResources() {
  if (!supabase) return sampleResources.filter((r) => r.status === 'pending')
  const { data, error } = await supabase.from('resources_view').select('*').eq('status', 'pending')
  if (error) throw error
  return data
}

// status: 'verified' or 'rejected'
export async function reviewResource(resourceId, status, lecturerId) {
  if (!supabase) throw new Error('Supabase is not configured yet')
  const { error } = await supabase
    .from('resources')
    .update({ status, verified_by: lecturerId, verified_at: new Date().toISOString() })
    .eq('id', resourceId)
  if (error) throw error
}
