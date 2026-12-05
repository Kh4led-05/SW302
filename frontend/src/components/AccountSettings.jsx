import { useState } from "react"
import SectionCard from "./SectionCard"
import TextField from "./TextField"
import Button from "./Button"

const emptyForm = { newPassword: "", confirmPassword: "" }

function validatePasswords(form) {
  const errors = {}
  if (form.newPassword.length < 8) {
    errors.newPassword = "Password must be at least 8 characters."
  } else if (!/[A-Za-z]/.test(form.newPassword) || !/\d/.test(form.newPassword)) {
    errors.newPassword = "Password must contain at least one letter and one number."
  }
  if (!form.confirmPassword) {
    errors.confirmPassword = "Confirm your new password."
  } else if (form.confirmPassword !== form.newPassword) {
    errors.confirmPassword = "Passwords don't match."
  }
  return errors
}

export default function AccountSettings() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("")

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setStatus("")
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validatePasswords(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus("")
      return
    }
    setForm(emptyForm)
    setStatus("Password updated.")
  }

  return (
    <SectionCard number="02" title="Account Settings" description="Keep your sign-in credentials secure.">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <TextField id="new-password" name="newPassword" label="New Password" type="password" autoComplete="new-password" placeholder="Enter new password" value={form.newPassword} onChange={handleChange} error={errors.newPassword} />
          <TextField id="confirm-password" name="confirmPassword" label="Confirm New Password" type="password" autoComplete="new-password" placeholder="Confirm new password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        </div>
        <p className="mt-3 text-sm text-neutral-600">At least 8 characters, with a letter and a number.</p>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 mt-6">
          <p role="status" className="text-sm font-semibold text-green-800">{status}</p>
          <Button type="submit" variant="outline" className="w-full sm:w-auto">Update Password</Button>
        </div>
      </form>
    </SectionCard>
  )
}
