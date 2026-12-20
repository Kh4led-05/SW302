import { useState } from "react"
import Modal from "./Modal"
import Button from "./Button"
import TextField from "./TextField"
import SelectField from "./SelectField"
import validateLibraryExercise from "../utils/validateLibraryExercise"
import { muscleGroups, equipmentList, difficulties } from "../data/exerciseOptions"

const emptyForm = { name: "", muscle: "", equipment: "", difficulty: "" }

export default function LibraryExerciseModal({ exercise, saving, onSave, onClose }) {
  const [form, setForm] = useState(
    exercise
      ? { name: exercise.name, muscle: exercise.muscle, equipment: exercise.equipment, difficulty: exercise.difficulty }
      : emptyForm
  )
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateLibraryExercise(form)
    setErrors(found)
    if (Object.keys(found).length === 0) onSave({ ...form, name: form.name.trim() })
  }

  return (
    <Modal title={exercise ? `Edit ${exercise.name}` : "Add exercise"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <TextField
          id="library-name"
          name="name"
          label="Name"
          type="text"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <SelectField
          id="library-muscle"
          name="muscle"
          label="Muscle group"
          placeholder="Choose a muscle group"
          options={muscleGroups}
          value={form.muscle}
          onChange={handleChange}
          error={errors.muscle}
        />
        <SelectField
          id="library-equipment"
          name="equipment"
          label="Equipment"
          placeholder="Choose the equipment"
          options={equipmentList}
          value={form.equipment}
          onChange={handleChange}
          error={errors.equipment}
        />
        <SelectField
          id="library-difficulty"
          name="difficulty"
          label="Difficulty"
          placeholder="Choose a difficulty"
          options={difficulties}
          value={form.difficulty}
          onChange={handleChange}
          error={errors.difficulty}
        />
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1 disabled:opacity-50" disabled={saving} onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="flex-1 disabled:opacity-50" disabled={saving}>
            {saving ? "Saving..." : exercise ? "Save" : "Add Exercise"}
          </Button>
        </div>
      </form>
    </Modal>
  )
}