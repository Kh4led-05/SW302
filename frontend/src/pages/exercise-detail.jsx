import { Link, useParams } from "react-router-dom"
import { exercises } from "../data/exercises"

export default function ExerciseDetail() {
  const { id } = useParams()
  const exercise = exercises.find((ex) => ex.id === Number(id))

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

          <button type="button" className="mt-6 rounded-lg bg-acc px-4 py-3 font-bold text-white hover:bg-acc-dark focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc">
            Add to Custom Routine
          </button>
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
    </div>
  )
}