import { useState } from "react"
import ExerciseCard from "../components/ExerciseCard"
import { exercises } from "../data/exercises"

const muscleGroups = ["Chest", "Back", "Legs", "Core", "Shoulders", "Cardio"]
const equipmentList = ["Bodyweight", "Dumbbell", "Barbell", "Machine"]
const difficulties = ["Beginner", "Intermediate", "Advanced"]
const difficultyOrder = { Beginner: 1, Intermediate: 2, Advanced: 3 }
const perPage = 6

export default function Exercises() {
  const [search, setSearch] = useState("")
  const [muscle, setMuscle] = useState("")
  const [equipment, setEquipment] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [sort, setSort] = useState("name-asc")
  const [page, setPage] = useState(1)

  const filtered = exercises.filter(
    (ex) =>
      ex.name.toLowerCase().includes(search.toLowerCase()) &&
      (muscle === "" || ex.muscle === muscle) &&
      (equipment === "" || ex.equipment === equipment) &&
      (difficulty === "" || ex.difficulty === difficulty)
  )

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "name-desc") return b.name.localeCompare(a.name)
    if (sort === "difficulty-asc") return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
    if (sort === "difficulty-desc") return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty]
    return a.name.localeCompare(b.name)
  })

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage))
  const start = (page - 1) * perPage
  const visible = sorted.slice(start, start + perPage)
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  const pageButton = "rounded-lg border px-3 py-2 text-sm font-semibold focus:outline focus:outline-2 focus:outline-acc"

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
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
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
            onChange={(e) => {
              setMuscle(e.target.value)
              setPage(1)
            }}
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
            onChange={(e) => {
              setEquipment(e.target.value)
              setPage(1)
            }}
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
            onChange={(e) => {
              setDifficulty(e.target.value)
              setPage(1)
            }}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline focus:outline-2 focus:outline-acc"
          >
            <option value="">Any</option>
            {difficulties.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600" aria-live="polite">{sorted.length} exercises</p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-semibold text-blk">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value)
              setPage(1)
            }}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline focus:outline-2 focus:outline-acc"
          >
            <option value="name-asc">Name (A to Z)</option>
            <option value="name-desc">Name (Z to A)</option>
            <option value="difficulty-asc">Difficulty (easiest first)</option>
            <option value="difficulty-desc">Difficulty (hardest first)</option>
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="mt-4 text-gray-600">No exercises match your filters.</p>
      ) : (
        <>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((ex) => (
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

          <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className={`${pageButton} border-gray-300 text-blk disabled:cursor-not-allowed disabled:opacity-50`}
            >
              Prev
            </button>
            {pageNumbers.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === page ? "page" : undefined}
                aria-label={`Page ${n}`}
                className={`${pageButton} ${n === page ? "border-acc bg-acc text-white" : "border-gray-300 text-blk hover:bg-gray-100"}`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className={`${pageButton} border-gray-300 text-blk disabled:cursor-not-allowed disabled:opacity-50`}
            >
              Next
            </button>
          </nav>
        </>
      )}
    </div>
  )
}