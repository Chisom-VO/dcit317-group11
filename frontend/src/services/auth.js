// AUTH: sign up, log in, log out, password reset, and profile lookup.
import { supabase } from '../lib/supabaseClient.js'

function requireClient() {
  if (!supabase) throw new Error('Supabase is not configured yet')
  return supabase
}

// role is 'student' or 'lecturer' (UI hint only; DB trigger/RLS owns trust).
export async function signUp({ email, password, fullName, role }) {
  const client = requireClient()
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role,
      },
    },
  })
  if (error) throw error
  return data
}

export async function signIn({ email, password }) {
  const client = requireClient()
  const { data, error } = await client.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  if (!supabase) return
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function requestPasswordReset(email, redirectTo) {
  const client = requireClient()
  const { data, error } = await client.auth.resetPasswordForEmail(
    email,
    redirectTo ? { redirectTo } : undefined,
  )
  if (error) throw error
  return data
}

export async function getProfile(userId) {
  if (!supabase || !userId) return null
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle()
  if (error) throw error
  return data
}