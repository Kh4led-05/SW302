import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const focusRing =
  "focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc-dark"
const textLink = `font-semibold text-acc-dark hover:text-acc hover:underline ${focusRing}`
const inputBase =
  "mt-1 block w-full rounded-md border bg-white px-3 py-3 text-sm text-blk placeholder:text-gray-500 focus:border-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"

function inputClass(hasError) {
  return `${inputBase} ${hasError ? "border-red-600" : "border-gray-300"}`
}

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  goal: "",
  height: "",
  weight: "",
  terms: false,
}

const goals = [
  { value: "strength", label: "Build strength" },
  { value: "lose-weight", label: "Lose weight" },
  { value: "endurance", label: "Improve endurance" },
  { value: "general", label: "Stay active" },
]

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = "Enter your full name."
  if (!form.email.trim()) errors.email = "Enter your email address."
  else if (!emailPattern.test(form.email.trim())) errors.email = "Enter a valid email address."
  if (!form.password) errors.password = "Enter a password."
  else if (form.password.length < 8) errors.password = "Password must be at least 8 characters."
  if (!form.confirmPassword) errors.confirmPassword = "Confirm your password."
  else if (form.password !== form.confirmPassword) errors.confirmPassword = "Passwords do not match."
  if (!form.goal) errors.goal = "Choose a fitness goal."
  if (form.height === "") errors.height = "Enter your height."
  else if (Number(form.height) < 100 || Number(form.height) > 250) errors.height = "Height must be between 100 and 250 cm."
  if (form.weight === "") errors.weight = "Enter your weight."
  else if (Number(form.weight) < 30 || Number(form.weight) > 300) errors.weight = "Weight must be between 30 and 300 kg."
  if (!form.terms) errors.terms = "You must accept the terms of use."
  return errors
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1 text-sm font-semibold text-red-700">
      {message}
    </p>
  )
}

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
  const navigate = useNavigate()
  const { register } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === "checkbox" ? checked : value })
    setErrors({ ...errors, [name]: undefined })
    setSubmitError("")
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      setSubmitError("")
      return
    }
    setErrors({})
    setSubmitError("")
    setSubmitting(true)
    try {
      const result = await register(form)
      if (!result.ok) {
        setErrors({ email: result.message })
        return
      }
      showToast("Account created. You can log in now.")
      navigate("/login")
    } catch (error) {
      setSubmitError(error.message)
      showToast("Could not create your account.", "error")
    } finally {
      setSubmitting(false)
    }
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

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-blk">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Alex Morgan"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={inputClass(errors.name)}
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-blk">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass(errors.email)}
            />
            <FieldError id="email-error" message={errors.email} />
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
              value={form.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error password-hint" : "password-hint"}
              className={inputClass(errors.password)}
            />
            <p id="password-hint" className="mt-1 text-xs text-gray-600">Use 8 or more characters.</p>
            <FieldError id="password-error" message={errors.password} />
          </div>

          <div>
            <label htmlFor="confirm-password" className="block text-sm font-semibold text-blk">Confirm password</label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              placeholder="Repeat your password"
              autoComplete="new-password"
              required
              value={form.confirmPassword}
              onChange={handleChange}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
              className={inputClass(errors.confirmPassword)}
            />
            <FieldError id="confirm-error" message={errors.confirmPassword} />
          </div>

          <div>
            <label htmlFor="goal" className="block text-sm font-semibold text-blk">Fitness goal</label>
            <select
              id="goal"
              name="goal"
              required
              value={form.goal}
              onChange={handleChange}
              aria-invalid={Boolean(errors.goal)}
              aria-describedby={errors.goal ? "goal-error" : undefined}
              className={inputClass(errors.goal)}
            >
              <option value="">Choose a goal</option>
              {goals.map((g) => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
            <FieldError id="goal-error" message={errors.goal} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="height" className="block text-sm font-semibold text-blk">Height (cm)</label>
              <input
                id="height"
                name="height"
                type="number"
                inputMode="decimal"
                min="100"
                max="250"
                placeholder="175"
                required
                value={form.height}
                onChange={handleChange}
                aria-invalid={Boolean(errors.height)}
                aria-describedby={errors.height ? "height-error" : undefined}
                className={inputClass(errors.height)}
              />
              <FieldError id="height-error" message={errors.height} />
            </div>

            <div>
              <label htmlFor="weight" className="block text-sm font-semibold text-blk">Weight (kg)</label>
              <input
                id="weight"
                name="weight"
                type="number"
                inputMode="decimal"
                min="30"
                max="300"
                placeholder="70"
                required
                value={form.weight}
                onChange={handleChange}
                aria-invalid={Boolean(errors.weight)}
                aria-describedby={errors.weight ? "weight-error" : undefined}
                className={inputClass(errors.weight)}
              />
              <FieldError id="weight-error" message={errors.weight} />
            </div>
          </div>

          <div>
            <label htmlFor="terms" className="flex items-start gap-2 text-sm text-gray-700">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                checked={form.terms}
                onChange={handleChange}
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={errors.terms ? "terms-error" : undefined}
                className={`mt-0.5 size-4 accent-acc-dark ${focusRing}`}
              />
              I agree to the terms of use
            </label>
            <FieldError id="terms-error" message={errors.terms} />
          </div>

          {submitError && (
            <p role="alert" className="text-sm font-semibold text-red-700">{submitError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className={`w-full rounded-md bg-acc-dark px-4 py-3 font-semibold text-white transition hover:bg-acc disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
          >
            {submitting ? "Creating account..." : "Create account"}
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