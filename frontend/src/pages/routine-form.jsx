import { useState } from "react"
import useLocalStorage from "../hooks/useLocalStorage"
import SectionCard from "../components/SectionCard"
import TextField from "../components/TextField"
import SelectField from "../components/SelectField"
import Button from "../components/Button"
import Modal from "../components/Modal"
import DayTabs from "../components/DayTabs"
import ExerciseModal from "../components/ExerciseModal"
import ExerciseRow from "../components/ExerciseRow"
import validateExercise from "../utils/validateExercise"
import { DAYS, DAY_NAMES, MEMBERS, GOALS, DIFFICULTIES, defaultRoutine } from "../data/routineData"

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function validateRoutine(routine) {
  const errors = {}
  const weeks = Number(routine.weeks)

  if (routine.name.trim().length < 3) errors.name = "Routine name must be at least 3 characters."
  if (!routine.member) errors.member = "Choose a member."
  if (!routine.goal) errors.goal = "Choose a fitness goal."
  if (!routine.difficulty) errors.difficulty = "Choose a difficulty level."
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 52) errors.weeks = "Duration must be 1 to 52 weeks."

  const allExercises = DAYS.flatMap((day) => routine.days[day])
  if (allExercises.length === 0) errors.schedule = "Add at least one exercise to the schedule."

  const exerciseErrors = {}
  for (const day of DAYS) {
    for (const exercise of routine.days[day]) {
      const found = validateExercise(exercise)
      if (Object.keys(found).length > 0) exerciseErrors[exercise.id] = found
    }
  }
  if (Object.keys(exerciseErrors).length > 0) {
    errors.exercises = exerciseErrors
    const badDays = DAYS.filter((day) => routine.days[day].some((exercise) => exerciseErrors[exercise.id]))
    errors.schedule = `Fix the highlighted sets, reps or rest values on ${badDays.map((day) => DAY_NAMES[day]).join(", ")}.`
  }

  return errors
}

export default function RoutineForm() {
  const [savedRoutine, setSavedRoutine] = useLocalStorage("fitplan-routine", defaultRoutine)
  const [routine, setRoutine] = useState(savedRoutine)
  const [selectedDay, setSelectedDay] = useState("Mon")
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("")
  const [editingExercise, setEditingExercise] = useState(null)
  const [exerciseToDelete, setExerciseToDelete] = useState(null)

  const dayExercises = routine.days[selectedDay]
  const hasErrors = Object.values(errors).some(Boolean)

  function updateField(event) {
    const { name, value } = event.target
    setRoutine({ ...routine, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setStatus("")
  }

  function updateDay(exercises) {
    setRoutine({ ...routine, days: { ...routine.days, [selectedDay]: exercises } })
    setStatus("")
  }

  function updateExercise(id, field, value) {
    updateDay(dayExercises.map((exercise) => (exercise.id === id ? { ...exercise, [field]: value } : exercise)))
    if (errors.exercises?.[id]?.[field]) {
      const rowErrors = { ...errors.exercises[id], [field]: undefined }
      setErrors({ ...errors, exercises: { ...errors.exercises, [id]: rowErrors } })
    }
  }

  function saveExercise(exercise) {
    if (exercise.id) {
      updateDay(dayExercises.map((item) => (item.id === exercise.id ? exercise : item)))
    } else {
      updateDay([...dayExercises, { ...exercise, id: makeId() }])
      setErrors({ ...errors, schedule: undefined })
    }
    setEditingExercise(null)
  }

  function confirmDelete() {
    updateDay(dayExercises.filter((exercise) => exercise.id !== exerciseToDelete.id))
    setExerciseToDelete(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateRoutine(routine)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus("")
      return
    }
    setSavedRoutine(routine)
    setStatus("Routine saved.")
  }

  function handleCancel() {
    setRoutine(savedRoutine)
    setErrors({})
    setStatus("Changes discarded.")
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-green-800 uppercase">Training</p>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight mt-2">Routine Builder</h1>
            <p className="text-neutral-600 mt-3">Create and customize workout plans for your members.</p>
          </div>
          <div className="hidden sm:flex shrink-0 gap-3">
            <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
            <Button type="submit">Save Routine</Button>
          </div>
        </div>

        <div role="status" aria-live="polite">
          {status && <p className="mb-4 rounded-md bg-green-50 px-4 py-3 font-semibold text-green-800">{status}</p>}
        </div>
        {hasErrors && (
          <p role="alert" className="mb-4 rounded-md bg-red-50 px-4 py-3 font-semibold text-red-700">
            Please fix the errors below before saving.
          </p>
        )}

        <SectionCard number="01" title="Routine Information" description="Set up the plan details and training objective." className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <TextField id="routine-name" name="name" label="Routine Name" value={routine.name} onChange={updateField} error={errors.name} />
            <SelectField id="routine-member" name="member" label="Assigned Member" placeholder="Choose a member" options={MEMBERS} value={routine.member} onChange={updateField} error={errors.member} />
            <SelectField id="routine-goal" name="goal" label="Fitness Goal" placeholder="Choose a goal" options={GOALS} value={routine.goal} onChange={updateField} error={errors.goal} />
            <SelectField id="routine-difficulty" name="difficulty" label="Difficulty Level" placeholder="Choose a level" options={DIFFICULTIES} value={routine.difficulty} onChange={updateField} error={errors.difficulty} />
            <TextField id="routine-weeks" name="weeks" label="Duration" type="number" min="1" max="52" suffix="weeks" value={routine.weeks} onChange={updateField} error={errors.weeks} />
          </div>
        </SectionCard>

        <SectionCard
          number="02"
          title="Workout Schedule"
          description="Select a day and organize its exercises."
          action={
            <Button className="w-full sm:w-auto flex items-center justify-center gap-2" onClick={() => setEditingExercise({})}>
              <span aria-hidden="true" className="text-xl leading-none">+</span> Add Exercise
            </Button>
          }
        >
          <DayTabs days={routine.days} selectedDay={selectedDay} onSelect={setSelectedDay} />

          {errors.schedule && <p className="mb-4 text-sm font-semibold text-red-700">{errors.schedule}</p>}

          {dayExercises.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed border-neutral-200 px-4 py-10 text-center">
              <p className="font-semibold">{DAY_NAMES[selectedDay]} is a rest day.</p>
              <p className="mt-1 text-sm text-neutral-600">Use Add Exercise to plan a workout for this day.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-y-2">
                <caption className="sr-only">Exercises for {DAY_NAMES[selectedDay]}</caption>
                <thead>
                  <tr className="text-xs font-semibold tracking-wider text-neutral-600 uppercase text-left">
                    <th scope="col" className="px-3 py-2 lg:w-1/2">Exercise Name</th>
                    <th scope="col" className="px-2 py-2">Sets</th>
                    <th scope="col" className="px-2 py-2">Reps</th>
                    <th scope="col" className="px-2 py-2">Rest (sec)</th>
                    <th scope="col" className="px-2 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dayExercises.map((exercise, index) => (
                    <ExerciseRow
                      key={exercise.id}
                      exercise={exercise}
                      index={index}
                      errors={errors.exercises?.[exercise.id]}
                      onChange={updateExercise}
                      onEdit={setEditingExercise}
                      onDelete={setExerciseToDelete}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>

        <div className="sm:hidden sticky bottom-0 z-10 pt-4 pb-4">
          <div className="flex gap-3 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg">
            <Button variant="secondary" className="flex-1 px-2" onClick={handleCancel}>Cancel</Button>
            <Button type="submit" className="flex-1 px-2">Save Routine</Button>
          </div>
        </div>
      </form>

      {editingExercise && (
        <ExerciseModal
          exercise={editingExercise.id ? editingExercise : null}
          dayName={DAY_NAMES[selectedDay]}
          onSave={saveExercise}
          onClose={() => setEditingExercise(null)}
        />
      )}

      {exerciseToDelete && (
        <Modal title="Remove exercise?" onClose={() => setExerciseToDelete(null)}>
          <p className="text-neutral-700">
            Remove <strong>{exerciseToDelete.name}</strong> from {DAY_NAMES[selectedDay]}?
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={() => setExerciseToDelete(null)}>Cancel</Button>
            <Button variant="danger" className="flex-1" onClick={confirmDelete}>Remove</Button>
          </div>
        </Modal>
      )}
    </>
  )
}
