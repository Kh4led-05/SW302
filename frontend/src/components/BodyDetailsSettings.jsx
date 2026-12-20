import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"
import SectionCard from "./SectionCard"
import TextField from "./TextField"
import Button from "./Button"

const goals = [
  { value: "strength", label: "Build strength" },
  { value: "lose-weight", label: "Lose weight" },
  { value: "endurance", label: "Improve endurance" },
  { value: "general", label: "Stay active" },
]

function validateBody(form) {
  const errors = {}
  if (!form.goal) errors.goal = "Choose a fitness goal."
  if (form.height === "") errors.height = "Enter your height."
  else if (Number(form.height) < 100 || Number(form.height) > 250) errors.height = "Height must be between 100 and 250 cm."
  if (form.weight === "") errors.weight = "Enter your weight."
  else if (Number(form.weight) < 30 || Number(form.weight) > 300) errors.weight = "Weight must be between 30 and 300 kg."
  return errors
}

export default function BodyDetailsSettings() {
  const { user, updateProfile } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({
    goal: (user.goal || "").toLowerCase(),
    height: user.height ? String(user.height) : "",
    weight: user.weight ? String(user.weight) : "",
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validateBody(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSaving(true)
    try {
      await updateProfile({
        goal: form.goal,
        height: Number(form.height),
        weight: Number(form.weight),
      })
      showToast("Body details saved.")
    } catch (error) {
      showToast(error.message, "error")
    } finally {
      setSaving(false)
    }
  }

  return (
    <SectionCard number="03" title="Body Details" description="Your fitness goal, height and weight.">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="body-goal" className="block text-sm font-semibold mb-2">Fitness Goal</label>
            <select
              id="body-goal"
              name="goal"
              value={form.goal}
              onChange={handleChange}
              aria-invalid={Boolean(errors.goal)}
              aria-describedby={errors.goal ? "body-goal-error" : undefined}
              className={`w-full border rounded-md px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-green-800 ${errors.goal ? "border-red-600" : "border-neutral-300"}`}
            >
              <option value="">Choose a goal</option>
              {goals.map((goal) => (
                <option key={goal.value} value={goal.value}>{goal.label}</option>
              ))}
            </select>
            {errors.goal && <p id="body-goal-error" className="mt-1 text-sm text-red-700">{errors.goal}</p>}
          </div>
          <TextField id="body-height" name="height" label="Height" type="number" min="100" max="250" suffix="cm" value={form.height} onChange={handleChange} error={errors.height} />
          <TextField id="body-weight" name="weight" label="Weight" type="number" min="30" max="300" suffix="kg" value={form.weight} onChange={handleChange} error={errors.weight} />
        </div>
        <div className="flex justify-end mt-6">
          <Button type="submit" disabled={saving} className="w-full sm:w-auto disabled:opacity-60">
            {saving ? "Saving..." : "Save Details"}
          </Button>
        </div>
      </form>
    </SectionCard>
  )
}