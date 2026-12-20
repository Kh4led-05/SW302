import { useEffect, useState } from "react"
import StatCard from "../components/StatCard"
import ActivityItem from "../components/ActivityItem"
import Spinner from "../components/Spinner"
import ErrorMessage from "../components/ErrorMessage"
import Modal from "../components/Modal"
import { getWorkouts, createWorkout, deleteWorkout } from "../services/api"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const Y_AXIS = [40, 30, 20, 10, 0]
const CHART_MAX = 40

function startOfWeek(date) {
  const d = new Date(date)
  const offset = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - offset)
  d.setHours(0, 0, 0, 0)
  return d
}

function dayIndex(dateString) {
  return (new Date(dateString).getDay() + 6) % 7
}

function toKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function computeStreak(workouts) {
  const days = new Set(workouts.map((w) => w.date))
  let streak = 0
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)
  if (!days.has(toKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }
  while (days.has(toKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

function validate({ title, date, minutes }) {
  const errs = {}
  if (!title.trim()) errs.title = "Workout name is required."
  if (!date) errs.date = "Date is required."
  if (!minutes || Number(minutes) <= 0) errs.minutes = "Minutes must be greater than 0."
  return errs
}

export default function Dashboard() {
  const { user } = useAuth()
  const { showToast } = useToast()

  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [title, setTitle] = useState("")
  const [date, setDate] = useState(toKey(new Date()))
  const [minutes, setMinutes] = useState("")
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

 const [reloadKey, setReloadKey] = useState(0)

useEffect(() => {
  let cancelled = false
  getWorkouts(user.id)
    .then((data) => {
      if (cancelled) return
      setWorkouts(data)
      setLoadError(null)
    })
    .catch((e) => {
      if (!cancelled) setLoadError(e.message || "Something went wrong")
    })
    .finally(() => {
      if (!cancelled) setLoading(false)
    })
  return () => {
    cancelled = true
  }
}, [user.id, reloadKey])

function retry() {
  setLoading(true)
  setLoadError(null)
  setReloadKey((k) => k + 1)
}
  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate({ title, date, minutes })
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSaving(true)
    try {
      const created = await createWorkout({
        userId: user.id,
        title: title.trim(),
        date,
        minutes: Number(minutes),
      })
      setWorkouts((prev) => [...prev, created])
      setTitle("")
      setMinutes("")
      showToast("Workout added!")
    } catch {
      showToast("Failed to add workout", "error")
    } finally {
      setSaving(false)
    }
  }

  async function confirmDelete() {
    setDeleting(true)
    try {
      await deleteWorkout(toDelete.id)
      setWorkouts((prev) => prev.filter((w) => w.id !== toDelete.id))
      showToast("Workout deleted!")
    } catch {
      showToast("Failed to delete workout", "error")
    } finally {
      setDeleting(false)
      setToDelete(null)
    }
  }

  if (loading) return <Spinner />
 if (loadError) return <ErrorMessage message={loadError} onRetry={retry} />

  const totalMinutes = workouts.reduce((sum, w) => sum + w.minutes, 0)
  const streak = computeStreak(workouts)

  const weekStart = startOfWeek(new Date())
  const week = DAYS.map((day) => ({ day, minutes: 0 }))
  workouts.forEach((w) => {
    if (startOfWeek(w.date).getTime() === weekStart.getTime()) {
      week[dayIndex(w.date)].minutes += w.minutes
    }
  })
  const activeDays = week.filter((d) => d.minutes > 0).length

  const recent = [...workouts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3)

  const stats = [
    { label: "Total Workouts", value: String(workouts.length) },
    { label: "Active Minutes", value: String(totalMinutes) },
    { label: "Current Workout Streak", value: `${streak} ${streak === 1 ? "day" : "days"}` },
  ]

  const inputClass = (field) =>
    `mt-1 w-full rounded border px-3 py-2 focus:outline focus:outline-2 focus:outline-acc ${
      errors[field] ? "border-red-600" : "border-gray-300"
    }`

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-acc-dark">Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome back — here's a quick look at your recent progress.</p>

      <section aria-label="Summary stats" className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-5">
        <section aria-labelledby="chart-title" className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-3">
          <div className="flex items-start justify-between">
            <div>
              <h2 id="chart-title" className="text-lg font-bold text-acc-dark">Weekly Workout Activity</h2>
              <p className="mt-1 text-sm text-gray-500 md:hidden">{activeDays} workout days · minutes</p>
            </div>
            <span className="hidden rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-acc-dark md:inline">{activeDays} workout days</span>
          </div>

          <div className="mt-4 flex gap-2">
            <div className="flex h-44 flex-col justify-between pr-1 text-right text-xs text-gray-500 md:h-52" aria-hidden="true">
              {Y_AXIS.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>

            <div className="flex-1">
              <div className="relative h-44 border-b border-gray-200 md:h-52">
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden="true">
                  {Y_AXIS.map((tick) => (
                    <span key={tick} className={tick === 0 ? "" : "border-t border-gray-100"}></span>
                  ))}
                </div>

                <div className="relative grid h-full grid-cols-7 items-end gap-2 px-1 md:gap-4">
                  {week.map((d) =>
                    d.minutes > 0 ? (
                      <div
                        key={d.day}
                        className="rounded-t-md bg-acc-dark"
                        style={{ height: `${Math.min((d.minutes / CHART_MAX) * 100, 100)}%` }}
                        title={`${d.day} - ${d.minutes} min`}
                      ></div>
                    ) : (
                      <div key={d.day}></div>
                    )
                  )}
                </div>
              </div>
              <div className="mt-2 grid grid-cols-7 gap-2 px-1 text-center text-xs text-gray-500 md:gap-4">
                {week.map((d) => (
                  <span key={d.day}>{d.day}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="recent-title" className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-2">
          <h2 id="recent-title" className="text-lg font-bold text-acc-dark">Recent Activity</h2>
          {recent.length === 0 ? (
            <p className="mt-3 text-sm text-gray-500">
              No workouts logged yet. Use the form below to add your first one!
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-gray-200">
              {recent.map((item) => (
                <ActivityItem
                  key={item.id}
                  title={item.title}
                  date={item.date}
                  minutes={item.minutes}
                  onDelete={() => setToDelete(item)}
                />
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="log-title" className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
        <h2 id="log-title" className="text-lg font-bold text-acc-dark">Log a Workout</h2>
        <form onSubmit={handleSubmit} noValidate className="mt-3 grid gap-3 md:grid-cols-4">
          <div>
            <label htmlFor="workout-title" className="block text-sm font-semibold text-blk">Name</label>
            <input
              id="workout-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "workout-title-error" : undefined}
              className={inputClass("title")}
            />
            {errors.title && (
              <p id="workout-title-error" role="alert" className="mt-1 text-sm font-semibold text-red-600">{errors.title}</p>
            )}
          </div>
          <div>
            <label htmlFor="workout-date" className="block text-sm font-semibold text-blk">Date</label>
            <input
              id="workout-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "workout-date-error" : undefined}
              className={inputClass("date")}
            />
            {errors.date && (
              <p id="workout-date-error" role="alert" className="mt-1 text-sm font-semibold text-red-600">{errors.date}</p>
            )}
          </div>
          <div>
            <label htmlFor="workout-minutes" className="block text-sm font-semibold text-blk">Minutes</label>
            <input
              id="workout-minutes"
              type="number"
              min="1"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              aria-invalid={Boolean(errors.minutes)}
              aria-describedby={errors.minutes ? "workout-minutes-error" : undefined}
              className={inputClass("minutes")}
            />
            {errors.minutes && (
              <p id="workout-minutes-error" role="alert" className="mt-1 text-sm font-semibold text-red-600">{errors.minutes}</p>
            )}
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-acc-dark px-5 py-2.5 font-bold text-white hover:opacity-90 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc disabled:opacity-60"
            >
              {saving ? "Adding..." : "Add Workout"}
            </button>
          </div>
        </form>
      </section>

      {toDelete && (
        <Modal onClose={() => setToDelete(null)} title="Delete workout?">
          <p className="text-gray-600">
            "{toDelete.title}" will be permanently removed. This can't be undone.
          </p>
          <div className="mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setToDelete(null)}
              className="rounded-lg border border-gray-300 px-4 py-2 font-semibold"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              disabled={deleting}
              className="rounded-lg bg-red-600 px-4 py-2 font-bold text-white hover:opacity-90 disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}