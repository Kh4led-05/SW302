import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { loginUser } from "../storage/auth"

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const focusRing =
  "focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc-dark"
const textLink = `font-semibold text-acc-dark hover:text-acc hover:underline ${focusRing}`
const inputBase =
  "mt-1 block w-full rounded-md border bg-white px-3 py-3 text-sm text-blk placeholder:text-gray-500 focus:border-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"

function inputClass(hasError) {
  return `${inputBase} ${hasError ? "border-red-600" : "border-gray-300"}`
}

function validate(email, password) {
  const errors = {}
  if (!email.trim()) errors.email = "Enter your email address."
  else if (!emailPattern.test(email.trim())) errors.email = "Enter a valid email address."
  if (!password) errors.password = "Enter your password."
  else if (password.length < 8) errors.password = "Password must be at least 8 characters."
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

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(false)
  const [errors, setErrors] = useState({})
  const [loginError, setLoginError] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(email, password)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      setLoginError("")
      return
    }
    const result = loginUser(email, password)
    if (!result.ok) {
      setErrors({})
      setLoginError(result.message)
      return
    }
    navigate("/dashboard")
  }

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:py-16">
      <section aria-labelledby="page-title">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-700">Fitness Workout</p>
        <h1 id="page-title" className="mt-1 text-4xl font-medium tracking-tight text-blk md:text-5xl">
          Welcome back
        </h1>
        <p className="mt-3 max-w-md text-gray-600">
          Sign in to continue tracking your routines and progress.
        </p>
        <ul className="mt-6 space-y-3 font-semibold text-blk">
          <li className="flex items-start gap-3"><Check /><span>Plan and save your routines</span></li>
          <li className="flex items-start gap-3"><Check /><span>Track weekly workout progress</span></li>
          <li className="flex items-start gap-3"><Check /><span>Keep your fitness goals organized</span></li>
        </ul>
      </section>

      <section
        aria-labelledby="form-title"
        className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:justify-self-end"
      >
        <nav aria-label="Account" className="grid grid-cols-2 gap-1 rounded-lg bg-gray-100 p-1">
          <Link
            to="/login"
            aria-current="page"
            className="block rounded-md bg-white px-4 py-2 text-center text-sm font-semibold text-acc-dark shadow focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="block rounded-md px-4 py-2 text-center text-sm font-semibold text-gray-700 hover:text-acc-dark focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-acc-dark"
          >
            Register
          </Link>
        </nav>

        <h2 id="form-title" className="mt-6 text-2xl font-medium text-blk">Login to your account</h2>
        <p className="mt-1 text-sm text-gray-600">Enter your details below.</p>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-blk">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setErrors({ ...errors, email: undefined })
                setLoginError("")
              }}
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
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setErrors({ ...errors, password: undefined })
                setLoginError("")
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={inputClass(errors.password)}
            />
            <FieldError id="password-error" message={errors.password} />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label htmlFor="remember" className="flex items-center gap-2 text-gray-700">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className={`size-4 accent-acc-dark ${focusRing}`}
              />
              Remember me
            </label>
            <a href="#" className={textLink}>Forgot password?</a>
          </div>

          {loginError && (
            <p role="alert" className="text-sm font-semibold text-red-700">{loginError}</p>
          )}

          <button
            type="submit"
            className={`w-full rounded-md bg-acc-dark px-4 py-3 font-semibold text-white hover:bg-acc ${focusRing}`}
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          New to Fitness Workout?{" "}
          <Link to="/register" className={textLink}>Register</Link>
        </p>
      </section>
    </div>
  )
}