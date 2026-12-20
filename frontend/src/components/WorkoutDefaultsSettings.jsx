import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"
import SectionCard from "./SectionCard"
import TextField from "./TextField"
import Button from "./Button"
import { defaultWorkoutDefaults } from "../data/settingsData"

function isWholeNumberBetween(value, min, max) {
  const number = Number(value)
  return value !== "" && Number.isInteger(number) && number >= min && number <= max
}

function validateDefaults(form) {
  const errors = {}
  if (!isWholeNumberBetween(form.sets, 1, 10)) errors.sets = "Sets must be a whole number from 1 to 10."
  if (!isWholeNumberBetween(form.reps, 1, 100)) errors.reps = "Reps must be a whole number from 1 to 100."
  if (!isWholeNumberBetween(form.rest, 0, 600)) errors.rest = "Rest must be 0 to 600 seconds."
  return errors
}

export default function WorkoutDefaultsSettings() {
  const { user, updateProfile } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({ ...defaultWorkoutDefaults, ...user.workoutDefaults })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateDefaults(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSaving(true)
    try {
      await updateProfile({ workoutDefaults: form })
      showToast("Workout defaults saved.")
    } catch (error) {
      showToast(error.message, "error")
    } finally {
      setSaving(false)
    }
  }

  return (
    <SectionCard number="02" title="Workout Defaults" description="Starting values for sets, reps and rest when you add an exercise to a routine.">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <TextField id="default-sets" name="sets" label="Sets" type="number" min="1" max="10" value={form.sets} onChange={handleChange} error={errors.sets} />
          <TextField id="default-reps" name="reps" label="Reps" type="number" min="1" max="100" value={form.reps} onChange={handleChange} error={errors.reps} />
          <TextField id="default-rest" name="rest" label="Rest time" type="number" min="0" max="600" suffix="sec" value={form.rest} onChange={handleChange} error={errors.rest} />
        </div>
        <div className="flex justify-end mt-6">
          <Button type="submit" disabled={saving} className="w-full sm:w-auto disabled:opacity-60">
            {saving ? "Saving..." : "Save Defaults"}
          </Button>
        </div>
      </form>
    </SectionCard>
  )
}