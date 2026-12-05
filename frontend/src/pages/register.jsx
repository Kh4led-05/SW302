import { useState } from "react"
import { Link } from "react-router-dom"
import { registerUser } from "../storage/auth"

const focusRing =
  "focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc-dark"
const textLink = `font-semibold text-acc-dark hover:text-acc hover:underline ${focusRing}`
const inputClass =
  "mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-3 text-sm text-blk placeholder:text-gray-500 focus:border-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  goal: "",
  terms: false,
}

const goals = [
  { value: "strength", label: "Build strength" },
  { value: "lose-weight", label: "Lose weight" },
  { value: "endurance", label: "Improve endurance" },
  { value: "general", label: "Stay active" },
]

function Check() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mt-0.5 size-5 shrink-0 text-acc-dark"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Register() {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === "checkbox" ? checked : value })
    setError("")
    setSuccess(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.")
      return
    }
    const result = registerUser(form)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setSuccess(true)
    setForm(emptyForm)
  }

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:py-12">
      <section aria-labelledby="page-title">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-700">Fitness Workout</p>
        <h1 id="page-title" className="mt-1 text-4xl font-medium tracking-tight text-blk md:text-5xl">
          Start your journey
        </h1>
        <p className="mt-3 max-w-md text-gray-600">
          Create a free account to build routines and follow your weekly progress.
        </p>
        <ul className="mt-6 space-y-3 font-semibold text-blk">
          <li className="flex items-start gap-3"><Check /><span>Build routines from the exercise library</span></li>
          <li className="flex items-start gap-3"><Check /><span>See your minutes and muscle groups at a glance</span></li>
          <li className="flex items-start gap-3"><Check /><span>Set one goal and keep it in view</span></li>
        </ul>
      </section>

      <section
        aria-labelledby="form-title"
        className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:justify-self-end"
      >
        <nav aria-label="Account" className="grid grid-cols-2 gap-1 rounded-lg bg-gray-100 p-1">
          <Link
            to="/login"
            className="block rounded-md px-4 py-2 text-center text-sm font-semibold text-gray-700 hover:text-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"
          >
            Login
          </Link>
          <Link
            to="/register"
            aria-current="page"
            className="block rounded-md bg-white px-4 py-2 text-center text-sm font-semibold text-acc-dark shadow focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"
          >
            Register
          </Link>
        </nav>

        <h2 id="form-title" className="mt-6 text-2xl font-medium text-blk">Create your account</h2>
        <p className="mt-1 text-sm text-gray-600">All fields are required.</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-blk">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Charlie Kirk"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-blk">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="kirk@example.com"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-blk">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              required
              minLength={8}
              aria-describedby="password-hint"
              value={form.password}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <p id="password-hint" className="-mt-2 text-xs text-gray-600">Use 8 or more characters.</p>
          <div>
            <label htmlFor="confirm-password" className="block text-sm font-semibold text-blk">Confirm password</label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              placeholder="Repeat your password"
              autoComplete="new-password"
              required
              minLength={8}
              value={form.confirmPassword}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="goal" className="block text-sm font-semibold text-blk">Fitness goal</label>
            <select
              id="goal"
              name="goal"
              required
              value={form.goal}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Choose a goal</option>
              {goals.map((g) => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
          </div>
          <label htmlFor="terms" className="flex items-start gap-2 text-sm text-gray-700">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              checked={form.terms}
              onChange={handleChange}
              className={`mt-0.5 size-4 accent-acc-dark ${focusRing}`}
            />
            I agree to the terms of use
          </label>

          {error && (
            <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>
          )}

          {success && (
            <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm font-semibold text-acc-dark">
              Account created successfully.
            </p>
          )}

          <button
            type="submit"
            className={`w-full rounded-md bg-acc-dark px-4 py-3 font-semibold text-white hover:bg-acc ${focusRing}`}
          >
            Create account
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className={textLink}>Login</Link>
        </p>
      </section>
    </div>
  )
}