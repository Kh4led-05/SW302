import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import Modal from "../components/Modal"
import Button from "../components/Button"
import TextField from "../components/TextField"
import useLocalStorage from "../hooks/useLocalStorage"
import validateExercise from "../utils/validateExercise"
import { exercises as initialExercises } from "../data/exercises"

export default function ExerciseDetail() {
  const { id } = useParams()
  const [exercises] = useLocalStorage("fitplan-exercises", initialExercises)
  const exercise = exercises.find((ex) => ex.id === Number(id))

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ sets: "3", reps: "10", rest: "60" })
  const [errors, setErrors] = useState({})
  const [added, setAdded] = useState(null)

  function openModal() {
    setErrors({})
    setOpen(true)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateExercise({ name: exercise.name, ...form })
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setAdded({ id: exercise.id, ...form })
      setOpen(false)
    }
  }

  if (!exercise) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-blk">Exercise not found</h1>
        <Link to="/exercises" className="mt-3 inline-block font-semibold text-acc-dark underline focus:outline focus:outline-2 focus:outline-acc">
          Back to Exercise Library
        </Link>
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
        <img src={exercise.image} alt={exercise.name} className="h-64 w-full rounded-xl bg-orange-50 object-contain lg:h-80" />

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

          {added && added.id === exercise.id && (
            <p role="status" className="mt-3 text-sm font-semibold text-acc-dark">
              Added to your routine: {added.sets} sets × {added.reps} reps, {added.rest} sec rest.
            </p>
          )}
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
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <TextField id="routine-sets" name="sets" label="Sets" type="number" min="1" max="10" value={form.sets} onChange={handleChange} error={errors.sets} />
              <TextField id="routine-reps" name="reps" label="Repetitions" type="number" min="1" max="100" value={form.reps} onChange={handleChange} error={errors.reps} />
            </div>
            <TextField id="routine-rest" name="rest" label="Rest time" type="number" min="0" max="600" suffix="sec" value={form.rest} onChange={handleChange} error={errors.rest} />
            <div className="flex gap-3 pt-2">
              <Button variant="secondary" className="flex-1" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" className="flex-1">Add</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}