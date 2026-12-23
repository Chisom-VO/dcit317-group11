// Keeps track of auth session + `profiles` row so guards wait for both.
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import { getProfile } from '../services/auth.js'

const AuthContext = createContext({
  user: null,
  profile: null,
  role: null,
  loading: false,
  profileError: null,
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState(null)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    let active = true

    async function syncSession(session) {
      const nextUser = session?.user ?? null
      if (!active) return

      setUser(nextUser)
      setProfileError(null)

      if (!nextUser) {
        setProfile(null)
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const nextProfile = await getProfile(nextUser.id)
        if (!active) return
        setProfile(nextProfile)
      } catch (err) {
        if (!active) return
        setProfile(null)
        setProfileError(err)
      } finally {
        if (active) setLoading(false)
      }
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return
      if (error) {
        setUser(null)
        setProfile(null)
        setProfileError(error)
        setLoading(false)
        return
      }
      syncSession(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      syncSession(session)
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const value = {
    user,
    profile,
    role: profile?.role ?? null,
    loading,
    profileError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}