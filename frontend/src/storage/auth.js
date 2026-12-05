const USERS_KEY = "fitplan_users"
const CURRENT_KEY = "fitplan_current_user"

export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

export function registerUser({ name, email, password, goal }) {
  const users = getUsers()
  const cleanEmail = email.trim().toLowerCase()

  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, message: "An account with this email already exists." }
  }

  users.push({ name: name.trim(), email: cleanEmail, password, goal })
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  return { ok: true }
}

export function loginUser(email, password) {
  const cleanEmail = email.trim().toLowerCase()
  const user = getUsers().find(
    (u) => u.email === cleanEmail && u.password === password
  )

  if (!user) {
    return { ok: false, message: "Incorrect email or password." }
  }

  localStorage.setItem(
    CURRENT_KEY,
    JSON.stringify({ name: user.name, email: user.email, goal: user.goal })
  )
  return { ok: true }
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_KEY))
  } catch {
    return null
  }
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_KEY)
}