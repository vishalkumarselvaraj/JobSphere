// Logged-in user state shared across the app.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api.js'
import { tokenStore } from '../services/token.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!tokenStore.get()) {
      setReady(true)
      return
    }
    api.auth
      .me()
      .then(setUser)
      .catch((err) => {
        // token expired / invalid -> log out; network errors keep the token
        if (err?.response?.status === 401) tokenStore.clear()
      })
      .finally(() => setReady(true))
  }, [])

  const finish = useCallback(({ token, user }) => {
    tokenStore.set(token)
    setUser(user)
    return user
  }, [])

  const value = useMemo(
    () => ({
      user,
      ready,
      isEmployer: user?.role === 'EMPLOYER',
      isSeeker: user?.role === 'SEEKER',
      login: (email, password) => api.auth.login({ email, password }).then(finish),
      register: (body) => api.auth.register(body).then(finish),
      logout: () => {
        tokenStore.clear()
        setUser(null)
      },
      setUser,
    }),
    [user, ready, finish],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
