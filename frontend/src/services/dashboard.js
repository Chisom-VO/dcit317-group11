import { supabase } from '../lib/supabaseClient.js'

async function safeCount(queryFn) {
  if (!supabase) return null
  try {
    const { count, error } = await queryFn()
    if (error) return null
    return count ?? 0
  } catch {
    return null
  }
}

export async function getStudentDashboardStats(userId, profile) {
  const [savedCourses, recentResources, myUploads] = await Promise.all([
    // Bookmarks table is not yet in 001_schema.sql; safeCount returns null -> '—'
    safeCount(() =>
      supabase
        .from('bookmarks')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', userId),
    ),
    safeCount(() => {
      let q = supabase
        .from('resources_view')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'verified')

      if (profile?.level) {
        q = q.eq('level', profile.level)
      }
      return q
    }),
    safeCount(() =>
      supabase
        .from('resources')
        .select('id', { count: 'exact', head: true })
        .eq('uploaded_by', userId),
    ),
  ])

  return { savedCourses, recentResources, myUploads }
}

export async function getLecturerDashboardStats(profile) {
  const [awaitingReview, myCourses, verifiedResources] = await Promise.all([
    safeCount(() =>
      supabase
        .from('resources')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'pending'),
    ),
    safeCount(() => {
      // courses_view exposes `department` (name), not `department_id`
      let q = supabase
        .from('courses_view')
        .select('id', { count: 'exact', head: true })

      if (profile?.department) {
        q = q.eq('department', profile.department)
      }
      return q
    }),
    safeCount(() =>
      supabase
        .from('resources')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'verified'),
    ),
  ])

  return { awaitingReview, myCourses, verifiedResources }
}