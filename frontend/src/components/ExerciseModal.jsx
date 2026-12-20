import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import Modal from "./Modal"
import Button from "./Button"
import TextField from "./TextField"
import SelectField from "./SelectField"
import validateExercise from "../utils/validateExercise"
import { EXERCISE_LIBRARY } from "../data/routineData"
import { defaultWorkoutDefaults } from "../data/settingsData"

export default function ExerciseModal({ exercise, dayName, onSave, onClose }) {
  const { user } = useAuth()
  const [form, setForm] = useState(
    exercise ?? { name: "", ...defaultWorkoutDefaults, ...user.workoutDefaults }
  )
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateExercise(form)
    setErrors(found)
    if (Object.keys(found).length === 0) onSave(form)
  }

  return (
    <Modal title={exercise ? `Edit ${exercise.name}` : `Add exercise to ${dayName}`} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <SelectField
          id="exercise-name"
          name="name"
          label="Exercise"
          placeholder="Choose an exercise"
          options={EXERCISE_LIBRARY}
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <div className="grid grid-cols-2 gap-4">
          <TextField id="exercise-sets" name="sets" label="Sets" type="number" min="1" max="10" value={form.sets} onChange={handleChange} error={errors.sets} />
          <TextField id="exercise-reps" name="reps" label="Reps" type="number" min="1" max="100" value={form.reps} onChange={handleChange} error={errors.reps} />
        </div>
        <TextField id="exercise-rest" name="rest" label="Rest time" type="number" min="0" max="600" suffix="sec" value={form.rest} onChange={handleChange} error={errors.rest} />
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="flex-1">{exercise ? "Save" : "Add Exercise"}</Button>
        </div>
      </form>
    </Modal>
  )
}