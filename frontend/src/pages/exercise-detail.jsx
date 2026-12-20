import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Modal from "../components/Modal"
import Button from "../components/Button"
import TextField from "../components/TextField"
import SelectField from "../components/SelectField"
import Spinner from "../components/Spinner"
import ErrorMessage from "../components/ErrorMessage"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"
import { getExercise, getRoutines, updateRoutine } from "../services/api"
import validateExercise from "../utils/validateExercise"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const linkStyle = "inline-block font-semibold text-acc-dark underline focus:outline focus:outline-2 focus:outline-acc"

export default function ExerciseDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { showToast } = useToast()
  const userId = user?.id

  const [exercise, setExercise] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [notFound, setNotFound] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const [open, setOpen] = useState(false)
  const [routines, setRoutines] = useState([])
  const [routinesLoading, setRoutinesLoading] = useState(false)
  const [routinesError, setRoutinesError] = useState("")
  const [routinesKey, setRoutinesKey] = useState(0)
  const [form, setForm] = useState({ routineId: "", day: "Mon", sets: "3", reps: "10", rest: "60" })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    getExercise(id)
      .then((data) => {
        if (active) {
          setExercise(data)
          setNotFound(false)
          setError("")
        }
      })
      .catch((err) => {
        if (!active) return
        if (err.message.includes("404")) setNotFound(true)
        else setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id, reloadKey])

  useEffect(() => {
    if (!open || !userId) return
    let active = true
    getRoutines(userId)
      .then((data) => {
        if (!active) return
        setRoutines(data)
        setForm((current) => ({ ...current, routineId: String(data[0]?.id ?? "") }))
      })
      .catch((err) => {
        if (active) setRoutinesError(err.message)
      })
      .finally(() => {
        if (active) setRoutinesLoading(false)
      })
    return () => {
      active = false
    }
  }, [open, userId, routinesKey])

  function retry() {
    setLoading(true)
    setError("")
    setReloadKey((key) => key + 1)
  }

  function openModal() {
    setErrors({})
    setRoutinesError("")
    if (userId) setRoutinesLoading(true)
    setOpen(true)
  }

  function retryRoutines() {
    setRoutinesLoading(true)
    setRoutinesError("")
    setRoutinesKey((key) => key + 1)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateExercise({ name: exercise.name, sets: form.sets, reps: form.reps, rest: form.rest })
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const routine = routines.find((r) => String(r.id) === form.routineId)
    const entry = {
      id: `${form.day.toLowerCase()}-${Date.now()}`,
      name: exercise.name,
      sets: form.sets,
      reps: form.reps,
      rest: form.rest,
    }

    setSaving(true)
    try {
      await updateRoutine(routine.id, {
        ...routine,
        days: { ...routine.days, [form.day]: [...(routine.days[form.day] ?? []), entry] },
      })
      showToast(`${exercise.name} added to ${routine.name} on ${form.day}`)
      setOpen(false)
    } catch (err) {
      showToast(err.message, "error")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner label="Loading exercise..." />

  if (error) return <ErrorMessage message={error} onRetry={retry} />

  if (notFound || !exercise) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-blk">Exercise not found</h1>
        <Link to="/exercises" className={`mt-3 ${linkStyle}`}>Back to Exercise Library</Link>
      </div>
    )
  }

  const badge = exercise.difficulty === "Advanced" ? "bg-acc-dark text-white" : "bg-green-300 text-acc-dark"

  return (
    <div>
      <Link to="/exercises" className="text-sm font-semibold text-acc-dark underline focus:outline focus:outline-2 focus:outline-acc">
        ← Back to Exercise Library
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <img
          src={exercise.image}
          alt={exercise.name}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = "/images/placeholder.svg"
          }}
          className="h-64 w-full rounded-xl bg-orange-50 object-contain lg:h-80"
        />

        <div>
          <h1 className="text-2xl font-bold text-blk md:text-3xl">{exercise.name}</h1>
          <p className="mt-1 text-gray-600">{exercise.muscle} • {exercise.equipment}</p>
          <span className={`mt-2 inline-block rounded px-2 py-0.5 text-xs font-semibold ${badge}`}>{exercise.difficulty}</span>

          <section aria-labelledby="targets-title" className="mt-5">
            <h2 id="targets-title" className="text-lg font-bold text-blk">Target muscles</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {exercise.targets.map((t) => (
                <li key={t} className="rounded-full border border-gray-300 px-3 py-1 text-sm text-gray-700">{t}</li>
              ))}
            </ul>
          </section>

          <Button aria-haspopup="dialog" onClick={openModal} className="mt-6">
            Add to Custom Routine
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section aria-labelledby="steps-title">
          <h2 id="steps-title" className="text-lg font-bold text-blk">Instructions</h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-gray-800">
            {exercise.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="tips-title">
          <h2 id="tips-title" className="text-lg font-bold text-blk">Safety tips</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-gray-800">
            {exercise.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>

      {open && (
        <Modal title={`Add ${exercise.name} to routine`} onClose={() => setOpen(false)}>
          {!user ? (
            <div>
              <p className="text-gray-700">Log in to add exercises to your routines.</p>
              <Link to="/login" className={`mt-4 ${linkStyle}`}>Log in</Link>
            </div>
          ) : routinesLoading ? (
            <Spinner label="Loading your routines..." />
          ) : routinesError ? (
            <ErrorMessage message={routinesError} onRetry={retryRoutines} />
          ) : routines.length === 0 ? (
            <div>
              <p className="text-gray-700">You don't have any routines yet. Create one first.</p>
              <Link to="/routine-form" className={`mt-4 ${linkStyle}`}>Create a routine</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="routine-select" className="mb-2 block text-sm font-semibold">Routine</label>
                <select
                  id="routine-select"
                  name="routineId"
                  value={form.routineId}
                  onChange={handleChange}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-green-800"
                >
                  {routines.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <SelectField id="routine-day" name="day" label="Day" options={days} value={form.day} onChange={handleChange} />
              <div className="grid grid-cols-2 gap-4">
                <TextField id="routine-sets" name="sets" label="Sets" type="number" min="1" max="10" value={form.sets} onChange={handleChange} error={errors.sets} />
                <TextField id="routine-reps" name="reps" label="Repetitions" type="number" min="1" max="100" value={form.reps} onChange={handleChange} error={errors.reps} />
              </div>
              <TextField id="routine-rest" name="rest" label="Rest time" type="number" min="0" max="600" suffix="sec" value={form.rest} onChange={handleChange} error={errors.rest} />
              <div className="flex gap-3 pt-2">
                <Button variant="secondary" className="flex-1 disabled:opacity-50" disabled={saving} onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 disabled:opacity-50" disabled={saving}>
                  {saving ? "Adding..." : "Add"}
                </Button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </div>
  )
}