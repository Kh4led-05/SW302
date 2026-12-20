import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"

const focusRing =
  "focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc-dark"
const inputBase =
  "mt-1 block w-full rounded-md border bg-white px-3 py-3 text-sm text-blk placeholder:text-gray-500 focus:border-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"
const outlineButton = `mt-3 w-full rounded-md border-2 border-acc-dark px-4 py-2 font-semibold text-acc-dark transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`

const goalLabels = {
  strength: "Build strength",
  "lose-weight": "Lose weight",
  endurance: "Improve endurance",
  general: "Stay active",
}

function formatJoined(iso) {
  if (!iso) return "New member"
  const date = new Date(iso)
  return (
    "Member since " +
    date.toLocaleDateString("en-US", { month: "long", year: "numeric" })
  )
}

function Avatar({ photo }) {
  if (photo) {
    return (
      <img
        src={photo}
        alt="Your profile"
        className="mx-auto size-16 rounded-full object-cover"
      />
    )
  }
  return (
    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gray-100">
      <svg
        viewBox="0 0 40 64"
        width="32"
        height="51"
        className="h-12 w-8 text-gray-400"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="20" cy="12" r="11" />
        <path d="M4 36h32L20 58z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { showToast } = useToast()
  const [newName, setNewName] = useState(user.name)
  const [nameError, setNameError] = useState("")
  const [photoError, setPhotoError] = useState("")
  const [saving, setSaving] = useState(false)

  async function handleNameSubmit(e) {
    e.preventDefault()
    const trimmed = newName.trim()
    if (trimmed.length < 2) {
      setNameError("Name must be at least 2 characters.")
      return
    }
    setNameError("")
    setSaving(true)
    try {
      await updateProfile({ name: trimmed })
      showToast("Name updated.")
    } catch (error) {
      setNameError(error.message)
      showToast("Could not update your name.", "error")
    } finally {
      setSaving(false)
    }
  }

  function handlePhotoChange(e) {
    const input = e.target
    const file = input.files[0]
    setPhotoError("")
    if (!file) return
    if (file.size > 1024 * 1024) {
      setPhotoError("Image must be smaller than 1 MB.")
      input.value = ""
      return
    }
    const reader = new FileReader()
    reader.onload = async () => {
      setSaving(true)
      try {
        await updateProfile({ photo: reader.result })
        showToast("Profile picture updated.")
      } catch (error) {
        setPhotoError(error.message)
        showToast("Could not update your picture.", "error")
      } finally {
        setSaving(false)
        input.value = ""
      }
    }
    reader.readAsDataURL(file)
  }

  const firstName = user.name.split(" ")[0]

  return (
    <>
      <header>
        <p className="text-sm font-bold uppercase tracking-widest text-acc-dark">My profile</p>
        <h1 className="mt-1 text-4xl font-medium tracking-tight text-blk md:text-5xl">
          Welcome back, {firstName}
        </h1>
        <p className="mt-2 text-gray-600">
          Keep your training details in one place.
        </p>
      </header>

      <div className="mt-6 grid items-start gap-6 md:grid-cols-[17rem_1fr]">
        <section
          aria-labelledby="member-name"
          className="rounded-xl border border-gray-200 bg-white p-6 text-center"
        >
          <Avatar photo={user.photo} />
          <h2 id="member-name" className="mt-3 text-xl font-medium text-blk">{user.name}</h2>
          <p className="mt-1 text-sm text-gray-600">{formatJoined(user.joined)}</p>

          <details className="mt-4 text-left">
            <summary
              className={`mx-auto block w-fit cursor-pointer list-none rounded-md bg-acc-dark px-5 py-2.5 font-semibold text-white hover:bg-acc [&::-webkit-details-marker]:hidden ${focusRing}`}
            >
              Edit profile
            </summary>

            <form onSubmit={handleNameSubmit} noValidate className="mt-4 border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-blk">Change name</h3>
              <label htmlFor="new-name" className="mt-2 block text-sm text-gray-700">Full name</label>
              <input
                id="new-name"
                name="new-name"
                type="text"
                autoComplete="name"
                required
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value)
                  setNameError("")
                }}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "new-name-error" : undefined}
                className={`${inputBase} ${nameError ? "border-red-600" : "border-gray-300"}`}
              />
              {nameError && (
                <p id="new-name-error" role="alert" className="mt-1 text-sm font-semibold text-red-700">{nameError}</p>
              )}
              <button type="submit" disabled={saving} aria-busy={saving} className={outlineButton}>
                {saving ? "Saving..." : "Save name"}
              </button>
            </form>

            <div className="mt-4 border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-blk">Change profile picture</h3>
              <label htmlFor="new-photo" className="mt-2 block text-sm text-gray-700">
                Choose an image (PNG or JPG, under 1 MB)
              </label>
              <input
                id="new-photo"
                name="new-photo"
                type="file"
                accept="image/png, image/jpeg"
                disabled={saving}
                onChange={handlePhotoChange}
                className={`mt-1 block w-full text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:font-semibold file:text-blk hover:file:bg-gray-200 ${focusRing}`}
              />
              {photoError && (
                <p role="alert" className="mt-2 text-sm font-semibold text-red-700">{photoError}</p>
              )}
            </div>
          </details>
        </section>

        <section
          aria-labelledby="overview-title"
          className="rounded-xl border border-gray-200 bg-white p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-acc-dark">Overview</p>
              <h2 id="overview-title" className="mt-1 text-2xl font-medium text-blk">
                Your fitness profile
              </h2>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-acc-dark">
              Active member
            </span>
          </div>
          <dl className="mt-4 grid sm:grid-cols-2 sm:gap-x-8">
            <div className="border-t border-gray-200 py-4">
              <dt className="text-sm text-gray-600">Email</dt>
              <dd className="mt-1 font-semibold text-blk">{user.email}</dd>
            </div>
            <div className="border-t border-gray-200 py-4">
              <dt className="text-sm text-gray-600">Fitness goal</dt>
              <dd className="mt-1 font-semibold text-blk">{goalLabels[user.goal] || user.goal || "Not set"}</dd>
            </div>
            <div className="border-t border-gray-200 py-4">
              <dt className="text-sm text-gray-600">Height</dt>
              <dd className="mt-1 font-semibold text-blk">{user.height ? `${user.height} cm` : "Not set"}</dd>
            </div>
            <div className="border-t border-gray-200 py-4">
              <dt className="text-sm text-gray-600">Weight</dt>
            <dd className="mt-1 font-semibold text-blk">{user.weight ? `${user.weight} kg` : "Not set"}</dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  )
}