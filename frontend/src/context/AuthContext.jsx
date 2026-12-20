import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { createUser, findUserByEmail, updateUser } from "../services/api"

const CURRENT_KEY = "fitplan_current_user"

const AuthContext = createContext(null)

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_KEY))
  } catch {
    return null
  }
}

function toSession(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    goal: user.goal,
    height: user.height,
    weight: user.weight,
    notifications: user.notifications,
    workoutDefaults: user.workoutDefaults,
    joined: user.joined,
    photo: user.photo,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession)

  const saveSession = useCallback((session) => {
    if (session) {
      localStorage.setItem(CURRENT_KEY, JSON.stringify(session))
    } else {
      localStorage.removeItem(CURRENT_KEY)
    }
    setUser(session)
  }, [])

  const login = useCallback(
    async (email, password) => {
      const cleanEmail = email.trim().toLowerCase()
      const matches = await findUserByEmail(cleanEmail)
      const found = matches.find((u) => u.password === password)

      if (!found) {
        return { ok: false, message: "Incorrect email or password." }
      }

      saveSession(toSession(found))
      return { ok: true }
    },
    [saveSession]
  )

  const register = useCallback(
    async ({ name, email, password, goal, height, weight }) => {
      const cleanEmail = email.trim().toLowerCase()
      const existing = await findUserByEmail(cleanEmail)

      if (existing.length > 0) {
        return { ok: false, message: "An account with this email already exists." }
      }

      await createUser({
        name: name.trim(),
        email: cleanEmail,
        password,
        goal,
        height: Number(height),
        weight: Number(weight),
        joined: new Date().toISOString(),
      })
      return { ok: true }
    },
    []
  )

  const logout = useCallback(() => {
    saveSession(null)
  }, [saveSession])

  const updateProfile = useCallback(
    async (changes) => {
      if (!user) return null
      const saved = await updateUser(user.id, changes)
      const session = toSession(saved)
      saveSession(session)
      return session
    },
    [user, saveSession]
  )

  const value = useMemo(
    () => ({ user, login, register, logout, updateProfile }),
    [user, login, register, logout, updateProfile]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return context
}