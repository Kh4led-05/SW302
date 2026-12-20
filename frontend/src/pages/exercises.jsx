import { useEffect, useState } from "react"
import ExerciseCard from "../components/ExerciseCard"
import LibraryExerciseModal from "../components/LibraryExerciseModal"
import Modal from "../components/Modal"
import Button from "../components/Button"
import Spinner from "../components/Spinner"
import ErrorMessage from "../components/ErrorMessage"
import { useToast } from "../context/ToastContext"
import { getExercises, createExercise, updateExercise, deleteExercise } from "../services/api"
import { muscleGroups, equipmentList, difficulties, newExerciseDefaults } from "../data/exerciseOptions"

const difficultyOrder = { Beginner: 1, Intermediate: 2, Advanced: 3 }
const perPage = 6

export default function Exercises() {
  const { showToast } = useToast()
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [reloadKey, setReloadKey] = useState(0)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState("")
  const [muscle, setMuscle] = useState("")
  const [equipment, setEquipment] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [sort, setSort] = useState("name-asc")
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    let active = true
    getExercises()
      .then((data) => {
        if (active) setExercises(data)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  function retry() {
    setLoading(true)
    setError("")
    setReloadKey((key) => key + 1)
  }

  function clearFilters() {
    setSearch("")
    setMuscle("")
    setEquipment("")
    setDifficulty("")
    setPage(1)
  }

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
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * perPage
  const visible = sorted.slice(start, start + perPage)
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  const pageButton = "rounded-lg border px-3 py-2 text-sm font-semibold focus:outline focus:outline-2 focus:outline-acc"

  async function handleSave(data) {
    setSaving(true)
    try {
      if (editing === "new") {
        const created = await createExercise({ ...newExerciseDefaults, ...data, targets: [data.muscle] })
        setExercises((current) => [...current, created])
        showToast(`${created.name} added`)
      } else {
        const updated = await updateExercise(editing.id, { ...editing, ...data })
        setExercises((current) => current.map((ex) => (ex.id === updated.id ? updated : ex)))
        showToast(`${updated.name} updated`)
      }
      setEditing(null)
    } catch (err) {
      showToast(err.message, "error")
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    setSaving(true)
    try {
      await deleteExercise(deleting.id)
      setExercises((current) => current.filter((ex) => ex.id !== deleting.id))
      showToast(`${deleting.name} deleted`)
      setDeleting(null)
    } catch (err) {
      showToast(err.message, "error")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-blk">Exercise Library</h1>
          <p className="mt-1 text-sm text-gray-600">Browse exercises and add them to your routine.</p>
        </div>
        {!loading && !error && <Button onClick={() => setEditing("new")}>+ Add exercise</Button>}
      </div>

      {loading && <Spinner label="Loading exercises..." />}

      {!loading && error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && exercises.length === 0 && (
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 p-8 text-center">
          <p className="font-semibold text-blk">Your library is empty.</p>
          <p className="mt-1 text-sm text-gray-600">Add your first exercise to get started.</p>
          <Button className="mt-4" onClick={() => setEditing("new")}>Add your first exercise</Button>
        </div>
      )}

      {!loading && !error && exercises.length > 0 && (
        <>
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
            <div className="mt-4 rounded-xl border border-dashed border-gray-300 p-8 text-center">
              <p className="font-semibold text-blk">No exercises match your filters.</p>
              <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear filters</Button>
            </div>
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
                    onEdit={() => setEditing(ex)}
                    onDelete={() => setDeleting(ex)}
                  />
                ))}
              </ul>

              <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`${pageButton} border-gray-300 text-blk disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  Prev
                </button>
                {pageNumbers.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    aria-current={n === currentPage ? "page" : undefined}
                    aria-label={`Page ${n}`}
                    className={`${pageButton} ${n === currentPage ? "border-acc bg-acc text-white" : "border-gray-300 text-blk hover:bg-gray-100"}`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`${pageButton} border-gray-300 text-blk disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  Next
                </button>
              </nav>
            </>
          )}
        </>
      )}

      {editing && (
        <LibraryExerciseModal
          exercise={editing === "new" ? null : editing}
          saving={saving}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <Modal title={`Delete ${deleting.name}?`} onClose={() => setDeleting(null)}>
          <p className="text-gray-700">This exercise will be removed from your library.</p>
          <div className="mt-4 flex gap-3">
            <Button variant="secondary" className="flex-1 disabled:opacity-50" disabled={saving} onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="danger" className="flex-1 disabled:opacity-50" disabled={saving} onClick={handleDelete}>
              {saving ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </Modal>
      )}
    </div>
  )
}