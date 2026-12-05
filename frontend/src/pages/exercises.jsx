import { useState } from "react"
import ExerciseCard from "../components/ExerciseCard"
import { exercises } from "../data/exercises"

const muscleGroups = ["Chest", "Back", "Legs", "Core", "Shoulders", "Cardio"]
const equipmentList = ["Bodyweight", "Dumbbell", "Barbell", "Machine"]
const difficulties = ["Beginner", "Intermediate", "Advanced"]

export default function Exercises() {
  const [search, setSearch] = useState("")
  const [muscle, setMuscle] = useState("")
  const [equipment, setEquipment] = useState("")
  const [difficulty, setDifficulty] = useState("")

  const filtered = exercises.filter(
    (ex) =>
      ex.name.toLowerCase().includes(search.toLowerCase()) &&
      (muscle === "" || ex.muscle === muscle) &&
      (equipment === "" || ex.equipment === equipment) &&
      (difficulty === "" || ex.difficulty === difficulty)
  )

  return (
    <div>
      <h1 className="text-2xl font-bold text-blk">Exercise Library</h1>
      <p className="mt-1 text-sm text-gray-600">Browse exercises and add them to your routine.</p>

      <div className="mt-4">
        <label htmlFor="search" className="sr-only">Search exercises</label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline focus:outline-2 focus:outline-acc"
        />
      </div>

      <section aria-label="Filters" className="mt-4 grid gap-3 md:grid-cols-3">
        <div>
          <label htmlFor="muscle" className="block text-sm font-semibold text-blk">Muscle group</label>
          <select
            id="muscle"
            value={muscle}
            onChange={(e) => setMuscle(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline focus:outline-2 focus:outline-acc"
          >
            <option value="">Any</option>
            {muscleGroups.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="equipment" className="block text-sm font-semibold text-blk">Equipment</label>
          <select
            id="equipment"
            value={equipment}
            onChange={(e) => setEquipment(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline focus:outline-2 focus:outline-acc"
          >
            <option value="">Any</option>
            {equipmentList.map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="difficulty" className="block text-sm font-semibold text-blk">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline focus:outline-2 focus:outline-acc"
          >
            <option value="">Any</option>
            {difficulties.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </section>

      <p className="mt-6 text-sm text-gray-600" aria-live="polite">{filtered.length} exercises</p>

      {filtered.length === 0 ? (
        <p className="mt-4 text-gray-600">No exercises match your filters.</p>
      ) : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ex) => (
            <ExerciseCard
              key={ex.id}
              id={ex.id}
              name={ex.name}
              muscle={ex.muscle}
              equipment={ex.equipment}
              difficulty={ex.difficulty}
              image={ex.image}
            />
          ))}
        </ul>
      )}
    </div>
  )
}