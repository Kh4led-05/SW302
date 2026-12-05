import { useState } from "react"
import { Link } from "react-router-dom"
import { getCurrentUser, updateCurrentUser } from "../storage/auth"

const focusRing =
  "focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc-dark"
const inputClass =
  "mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm text-blk placeholder:text-gray-500 focus:border-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"
const outlineButton = `mt-3 w-full rounded-md border-2 border-acc-dark px-4 py-2 font-semibold text-acc-dark hover:bg-green-50 ${focusRing}`

const goalLabels = {
  strength: "Build strength",
  "lose-weight": "Lose weight",
  endurance: "Improve endurance",
  general: "Stay active",
}

const week = [
  { day: "Monday", short: "M", minutes: 50 },
  { day: "Tuesday", short: "T", minutes: 0 },
  { day: "Wednesday", short: "W", minutes: 40 },
  { day: "Thursday", short: "T", minutes: 0 },
  { day: "Friday", short: "F", minutes: 46 },
  { day: "Saturday", short: "S", minutes: 50 },
  { day: "Sunday", short: "S", minutes: 0 },
]

const maxMinutes = Math.max(...week.map((d) => d.minutes))
const totalMinutes = week.reduce((sum, d) => sum + d.minutes, 0)
const workoutCount = week.filter((d) => d.minutes > 0).length
const streak = 3
const chartLabel =
  "Minutes trained per day: " +
  week.map((d) => `${d.day} ${d.minutes} minutes`).join("; ")

const stats = [
  { value: workoutCount, label: "Workouts" },
  { value: totalMinutes, label: "Minutes" },
  { value: streak, label: "Day streak" },
]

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
  const [user, setUser] = useState(getCurrentUser)
  const [newName, setNewName] = useState(user ? user.name : "")
  const [nameMessage, setNameMessage] = useState("")
  const [photoMessage, setPhotoMessage] = useState("")
  const [photoError, setPhotoError] = useState("")

  if (!user) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-6 text-center">
        <h1 className="text-2xl font-medium text-blk">You are not logged in</h1>
        <p className="mt-2 text-gray-600">Log in to see your profile.</p>
        <Link
          to="/login"
          className={`mt-4 inline-block rounded-md bg-acc-dark px-5 py-2.5 font-semibold text-white hover:bg-acc ${focusRing}`}
        >
          Go to login
        </Link>
      </div>
    )
  }

  function handleNameSubmit(e) {
    e.preventDefault()
    const trimmed = newName.trim()
    if (!trimmed) return
    setUser(updateCurrentUser({ name: trimmed }))
    setNameMessage("Name saved.")
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0]
    setPhotoMessage("")
    setPhotoError("")
    if (!file) return
    if (file.size > 1024 * 1024) {
      setPhotoError("Image must be smaller than 1 MB.")
      e.target.value = ""
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setUser(updateCurrentUser({ photo: reader.result }))
      setPhotoMessage("Picture saved.")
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
          Keep your training details and weekly progress in one place.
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

            <form onSubmit={handleNameSubmit} className="mt-4 border-t border-gray-200 pt-4">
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
                  setNameMessage("")
                }}
                className={inputClass}
              />
              <button type="submit" className={outlineButton}>Save name</button>
              {nameMessage && (
                <p role="status" className="mt-2 text-sm font-semibold text-acc-dark">{nameMessage}</p>
              )}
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
                onChange={handlePhotoChange}
                className={`mt-1 block w-full text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:font-semibold file:text-blk hover:file:bg-gray-200 ${focusRing}`}
              />
              {photoError && (
                <p role="alert" className="mt-2 text-sm font-semibold text-red-700">{photoError}</p>
              )}
              {photoMessage && (
                <p role="status" className="mt-2 text-sm font-semibold text-acc-dark">{photoMessage}</p>
              )}
            </div>
          </details>
        </section>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <section aria-labelledby="overview-title">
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
                <dd className="mt-1 font-semibold text-blk">{goalLabels[user.goal] || "Not set"}</dd>
              </div>
              <div className="border-t border-gray-200 py-4">
                <dt className="text-sm text-gray-600">Height</dt>
                <dd className="mt-1 font-semibold text-blk">Not set</dd>
              </div>
              <div className="border-t border-gray-200 py-4">
                <dt className="text-sm text-gray-600">Weight</dt>
                <dd className="mt-1 font-semibold text-blk">Not set</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="activity-title" className="mt-4 border-t border-gray-200 pt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-acc-dark">This week</p>
            <h2 id="activity-title" className="mt-1 text-xl font-medium text-blk">Workout activity</h2>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-lg bg-gray-100 p-4">
                  <p className="text-2xl font-bold text-acc-dark">{s.value}</p>
                  <p className="mt-1 text-sm text-gray-700">{s.label}</p>
                </div>
              ))}
            </div>

            <figure className="mt-4">
              <figcaption className="sr-only">Minutes trained per day this week</figcaption>
              <ul
                role="img"
                aria-label={chartLabel}
                className="flex h-40 items-end gap-2 border-b border-l border-gray-300 px-2"
              >
                {week.map((d, i) => (
                  <li key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    {d.minutes > 0 ? (
                      <div
                        className="w-full max-w-8 rounded-t bg-acc-dark"
                        style={{ height: `${(d.minutes / maxMinutes) * 100}%` }}
                      ></div>
                    ) : (
                      <div className="h-0.5 w-full max-w-8 bg-gray-300"></div>
                    )}
                    <span className="text-xs text-gray-700" aria-hidden="true">{d.short}</span>
                  </li>
                ))}
              </ul>
            </figure>
          </section>
        </div>
      </div>
    </>
  )
}