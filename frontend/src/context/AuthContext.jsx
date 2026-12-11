import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api, getToken, setToken } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(getToken()))

  useEffect(() => {
    if (!getToken()) return
    api('/auth/me')
      .then((d) => setUser(d.user))
      .catch(() => setToken(null))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const d = await api('/auth/login', { method: 'POST', body: { email, password } })
    setToken(d.token)
    setUser(d.user)
    return d.user
  }

  const register = async (form) => {
    const d = await api('/auth/register', { method: 'POST', body: form })
    setToken(d.token)
    setUser(d.user)
    return d.user
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  const updateProfile = async (profile) => {
    const d = await api('/auth/me', { method: 'PATCH', body: profile })
    setUser(d.user)
    return d.user
  }

  const refreshUser = useCallback(async () => {
    try {
      const d = await api('/auth/me')
      setUser(d.user)
    } catch {
      // ignore
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
export const userId = (u) => u?._id || u?.id