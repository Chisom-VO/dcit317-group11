// The ONE place the frontend connects to Supabase (our database, login and file storage).
// Every file in src/services/ imports `supabase` from here.
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// True when .env.local has been filled in. Pages use this to show a friendly
// notice instead of crashing while the backend isn't set up yet.
export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('your-project-id'),
)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
