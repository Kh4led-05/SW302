import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { exercises } from "../data/exercises"

export default function ExerciseDetail() {
  const { id } = useParams()
  const exercise = exercises.find((ex) => ex.id === Number(id))

  const [open, setOpen] = useState(false)
  const [sets, setSets] = useState("3")
  const [reps, setReps] = useState("10")
  const [added, setAdded] = useState(false)
  const setsRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    setAdded(false)
  }, [id])

  useEffect(() => {
    if (!open) return
    setsRef.current.focus()
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      if (buttonRef.current) buttonRef.current.focus()
    }
  }, [open])

  function handleSubmit(e) {
    e.preventDefault()
    setOpen(false)
    setAdded(true)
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
  const inputStyle = "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline focus:outline-2 focus:outline-acc"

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

          <button
            ref={buttonRef}
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="mt-6 rounded-lg bg-acc px-4 py-3 font-bold text-white hover:bg-acc-dark focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc"
          >
            Add to Custom Routine
          </button>

          {added && (
            <p role="status" className="mt-3 text-sm font-semibold text-acc-dark">
              Added to your routine: {sets} sets × {reps} reps.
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
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="routine-title"
            className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="routine-title" className="text-lg font-bold text-blk">Add {exercise.name} to routine</h2>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="sets" className="block text-sm font-semibold text-blk">Sets</label>
                <input
                  ref={setsRef}
                  id="sets"
                  type="number"
                  min="1"
                  max="20"
                  required
                  value={sets}
                  onChange={(e) => setSets(e.target.value)}
                  className={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="reps" className="block text-sm font-semibold text-blk">Repetitions</label>
                <input
                  id="reps"
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  className={inputStyle}
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-gray-300 px-4 py-2 font-semibold text-blk hover:bg-gray-100 focus:outline focus:outline-2 focus:outline-acc"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-acc px-4 py-2 font-bold text-white hover:bg-acc-dark focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}