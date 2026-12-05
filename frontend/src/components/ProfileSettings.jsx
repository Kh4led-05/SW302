import { useState } from "react"
import useLocalStorage from "../hooks/useLocalStorage"
import SectionCard from "./SectionCard"
import TextField from "./TextField"
import Button from "./Button"
import { defaultProfile } from "../data/settingsData"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_PHOTO_BYTES = 2 * 1024 * 1024

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  return parts.slice(0, 2).map((part) => part[0].toUpperCase()).join("") || "?"
}

function validateProfile(profile) {
  const errors = {}
  if (profile.fullName.trim().length < 2) errors.fullName = "Full name must be at least 2 characters."
  if (!EMAIL_PATTERN.test(profile.email.trim())) errors.email = "Enter a valid email address, like name@example.com."
  if (profile.role.length > 50) errors.role = "Role must be 50 characters or fewer."
  return errors
}

export default function ProfileSettings() {
  const [savedProfile, setSavedProfile] = useLocalStorage("fitplan-profile", defaultProfile)
  const [profile, setProfile] = useState(savedProfile)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("")

  function handleChange(event) {
    const { name, value } = event.target
    setProfile({ ...profile, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setStatus("")
  }

  function handlePhotoChange(event) {
    const file = event.target.files[0]
    event.target.value = ""
    if (!file) return

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setErrors({ ...errors, photo: "Photo must be a JPG or PNG file." })
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setErrors({ ...errors, photo: "Photo must be 2 MB or smaller." })
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setProfile((current) => ({ ...current, photo: reader.result }))
      setErrors((current) => ({ ...current, photo: undefined }))
      setStatus("")
    }
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateProfile(profile)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus("")
      return
    }
    setSavedProfile(profile)
    setStatus("Profile saved.")
  }

  return (
    <SectionCard number="01" title="Profile Settings" description="Update your personal information.">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex items-center gap-4 mb-6">
          {profile.photo ? (
            <img src={profile.photo} alt="Your profile picture" className="w-14 h-14 shrink-0 rounded-full object-cover" />
          ) : (
            <div aria-hidden="true" className="w-14 h-14 shrink-0 rounded-full bg-green-800 text-white text-xl font-bold flex items-center justify-center">
              {getInitials(profile.fullName)}
            </div>
          )}
          <div>
            <p className="font-semibold">Profile Picture</p>
            <p className="text-sm text-neutral-600">JPG or PNG, up to 2 MB</p>
            <div className="flex gap-4">
              <label className="text-sm font-semibold text-green-800 cursor-pointer hover:underline focus-within:outline focus-within:outline-2 focus-within:outline-green-800">
                Change photo
                <input type="file" accept="image/png, image/jpeg" className="sr-only" onChange={handlePhotoChange} />
              </label>
              {profile.photo && (
                <button
                  type="button"
                  onClick={() => setProfile({ ...profile, photo: "" })}
                  className="text-sm font-semibold text-red-700 hover:underline focus:outline focus:outline-2 focus:outline-red-700"
                >
                  Remove
                </button>
              )}
            </div>
            {errors.photo && <p role="alert" className="mt-1 text-sm text-red-700">{errors.photo}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <TextField id="profile-name" name="fullName" label="Full Name" autoComplete="name" value={profile.fullName} onChange={handleChange} error={errors.fullName} />
          <TextField id="profile-email" name="email" label="Email Address" type="email" autoComplete="email" value={profile.email} onChange={handleChange} error={errors.email} />
          <TextField id="profile-role" name="role" label="Role / Job Title" value={profile.role} onChange={handleChange} error={errors.role} />
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 mt-6">
          <p role="status" className="text-sm font-semibold text-green-800">{status}</p>
          <Button type="submit" className="w-full sm:w-auto">Save Changes</Button>
        </div>
      </form>
    </SectionCard>
  )
}
