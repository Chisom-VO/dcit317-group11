// SEARCH: find resources by course code or title.
import { supabase } from '../lib/supabaseClient.js'
import { sampleResources } from './sampleData.js'

export async function searchResources(term) {
  const q = term.trim()
  if (!q) return []
  if (!supabase) {
    const lower = q.toLowerCase()
    return sampleResources.filter(
      (r) => r.title.toLowerCase().includes(lower) || r.course_code.toLowerCase().includes(lower),
    )
  }
  // Simple version: case-insensitive match on title or course code.
  // TODO (backend): switch to the full-text `search_vector` column for better results.
  const safe = q.replace(/[%,()]/g, ' ')
  const { data, error } = await supabase
    .from('resources_view')
    .select('*')
    .eq('status', 'verified')
    .or(`title.ilike.%${safe}%,course_code.ilike.%${safe}%`)
    .limit(50)
  if (error) throw error
  return data
}
