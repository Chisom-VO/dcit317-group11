// SEARCH: find resources by course code or title, narrowed by filters.
import { supabase } from '../lib/supabaseClient.js'
import { sampleCourses, sampleResources } from './sampleData.js'

// "dcit317", "DCIT 317" and "Dcit  317" should all match.
const squash = (text) => text.toLowerCase().replace(/\s+/g, '')

// filters: { department?, level?, semester?, type? }
export async function searchResources(term, filters = {}) {
  const q = term.trim()
  const { department, level, semester, type } = filters

  if (!supabase) {
    const needle = squash(q)
    return sampleResources
      // Sample resources have no department/level/semester, so copy them from the course.
      .map((r) => {
        const course = sampleCourses.find((c) => c.code === r.course_code)
        return { ...r, department: course?.department, level: course?.level, semester: course?.semester }
      })
      .filter(
        (r) =>
          (squash(r.title).includes(needle) || squash(r.course_code).includes(needle)) &&
          (!department || r.department === department) &&
          (!level || r.level === Number(level)) &&
          (!semester || r.semester === Number(semester)) &&
          (!type || r.resource_type === type),
      )
  }

  // TODO (backend): switch to the full-text `search_vector` column for better results.
  let query = supabase.from('resources_view').select('*').eq('status', 'verified')
  if (q) {
    const safe = q.replace(/[%,()]/g, ' ')
    // Course codes are stored without spaces, e.g. DCIT317.
    const code = safe.replace(/\s+/g, '')
    query = query.or(`title.ilike.%${safe}%,course_code.ilike.%${code}%`)
  }
  if (department) query = query.eq('department', department)
  if (level) query = query.eq('level', Number(level))
  if (semester) query = query.eq('semester', Number(semester))
  if (type) query = query.eq('resource_type', type)

  const { data, error } = await query.limit(50)
  if (error) throw error
  return data
}
