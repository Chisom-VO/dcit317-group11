// AUTH: sign up, log in, log out, and read the user's profile (student or lecturer).
import { supabase } from '../lib/supabaseClient.js'

// role is 'student' or 'lecturer'. Saved in the user's metadata; a database
// trigger (backend) copies it into the `profiles` table.
export async function signUp({ email, password, fullName, role }) {
  if (!supabase) throw new Error('Supabase is not configured yet')
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, role } },
  })
  if (error) throw error
  return data
}

export async function signIn({ email, password }) {
  if (!supabase) throw new Error('Supabase is not configured yet')
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  if (!supabase) return
  await supabase.auth.signOut()
}

export async function getProfile(userId) {
  if (!supabase) return null
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single()
  if (error) throw error
  return data
}
