import { isSupabaseConfigured } from '../lib/supabaseClient.js'

// Shown at the top of pages while .env.local hasn't been filled in yet.
export default function SetupNotice() {
  if (isSupabaseConfigured) return null
  return (
    <div className="notice">
      Not connected to Supabase yet. Copy <code>frontend/.env.example</code> to{' '}
      <code>frontend/.env.local</code> and add the URL and key. Pages still work with sample data.
    </div>
  )
}
