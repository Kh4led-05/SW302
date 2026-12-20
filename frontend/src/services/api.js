const BASE_URL = "http://localhost:3001"

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    })
  } catch {
    throw new Error("Cannot reach the server. Make sure the API is running.")
  }

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json()
}

const get = (path) => request(path)

const post = (path, body) =>
  request(path, { method: "POST", body: JSON.stringify(body) })

const put = (path, body) =>
  request(path, { method: "PUT", body: JSON.stringify(body) })

const patch = (path, body) =>
  request(path, { method: "PATCH", body: JSON.stringify(body) })

const remove = (path) => request(path, { method: "DELETE" })

export const getExercises = () => get("/exercises")
export const getExercise = (id) => get(`/exercises/${id}`)
export const createExercise = (exercise) => post("/exercises", exercise)
export const updateExercise = (id, exercise) => put(`/exercises/${id}`, exercise)
export const deleteExercise = (id) => remove(`/exercises/${id}`)

export const getRoutines = (userId) => get(`/routines?userId=${userId}`)
export const getRoutine = (id) => get(`/routines/${id}`)
export const createRoutine = (routine) => post("/routines", routine)
export const updateRoutine = (id, routine) => put(`/routines/${id}`, routine)
export const deleteRoutine = (id) => remove(`/routines/${id}`)

export const getWorkouts = (userId) => get(`/workouts?userId=${userId}`)
export const createWorkout = (workout) => post("/workouts", workout)
export const deleteWorkout = (id) => remove(`/workouts/${id}`)

export const findUserByEmail = (email) =>
  get(`/users?email=${encodeURIComponent(email)}`)
export const createUser = (user) => post("/users", user)
export const updateUser = (id, changes) => patch(`/users/${id}`, changes)