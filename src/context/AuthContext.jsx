import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getJSON, setJSON, remove } from '../utils/storage'
import { defaultUsers } from '../utils/fakeData'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

const USERS_KEY = 'ems_users'
const SESSION_KEY = 'ems_session'

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const existing = getJSON(USERS_KEY, null)
    if (existing && existing.length) return existing
    setJSON(USERS_KEY, defaultUsers)
    return defaultUsers
  })
  const [session, setSession] = useState(() => getJSON(SESSION_KEY, null))

  useEffect(() => setJSON(USERS_KEY, users), [users])
  useEffect(() => {
    if (session) setJSON(SESSION_KEY, session)
    else remove(SESSION_KEY)
  }, [session])

  const signup = ({ name, email, password }) => {
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase())
    if (exists) throw new Error('User already exists')
    const newUser = { id: crypto.randomUUID?.() || Date.now().toString(), name, email, password }
    const list = [...users, newUser]
    setUsers(list)
    setSession({ userId: newUser.id, email: newUser.email, name: newUser.name })
    return newUser
  }

  const login = ({ email, password }) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) throw new Error('Invalid credentials')
    setSession({ userId: found.id, email: found.email, name: found.name })
    return found
  }

  const logout = () => setSession(null)

  const value = useMemo(() => ({ users, session, signup, login, logout }), [users, session])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
