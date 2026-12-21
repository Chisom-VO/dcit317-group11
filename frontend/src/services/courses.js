// COURSE-CODE REPOSITORY: list courses, filtered by department, level and semester.
import { supabase } from '../lib/supabaseClient.js'
import { sampleCourses } from './sampleData.js'

// filters: { department?, level?, semester? }
export async function listCourses(filters = {}) {
  if (!supabase) {
    return sampleCourses.filter(
      (c) =>
        (!filters.department || c.department === filters.department) &&
        (!filters.level || c.level === Number(filters.level)) &&
        (!filters.semester || c.semester === Number(filters.semester)),
    )
  }
  // TODO (backend + frontend): confirm the column names once the schema is final.
  let query = supabase.from('courses_view').select('*').order('code')
  if (filters.department) query = query.eq('department', filters.department)
  if (filters.level) query = query.eq('level', filters.level)
  if (filters.semester) query = query.eq('semester', filters.semester)
  const { data, error } = await query
  if (error) throw error
  return data
}
