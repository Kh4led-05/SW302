import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/exercises", label: "Exercises" },
  { to: "/routine-form", label: "Routines" },
  { to: "/settings", label: "Settings" },
]

const menuItem =
  "block rounded px-3 py-2 text-blk hover:bg-gray-100 focus:outline focus:outline-2 focus:outline-acc"

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <header className="bg-acc-dark">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6"
      >
        <ul className="hidden items-center gap-10 font-semibold text-white md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `hover:underline focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-white ${
                    isActive ? "underline decoration-2 underline-offset-8" : ""
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <details key={`menu-${location.pathname}`} className="relative md:hidden">
          <summary
            aria-label="Open menu"
            className="cursor-pointer list-none rounded p-2 text-2xl text-white focus:outline focus:outline-2 focus:outline-white [&::-webkit-details-marker]:hidden"
          >
            ☰
          </summary>
          <ul className="absolute left-0 z-10 mt-2 w-48 rounded border border-gray-200 bg-white p-2 shadow">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `${menuItem} ${isActive ? "bg-gray-100 font-semibold text-acc-dark" : ""}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </details>

        <details key={`account-${location.pathname}`} className="relative">
          <summary
            aria-label="Account menu"
            className="cursor-pointer list-none rounded p-1 text-gray-300 focus:outline focus:outline-2 focus:outline-white [&::-webkit-details-marker]:hidden"
          >
            <svg viewBox="0 0 40 64" className="h-10 w-7" fill="currentColor" aria-hidden="true">
              <circle cx="20" cy="12" r="11" />
              <path d="M4 36h32L20 58z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
            </svg>
          </summary>
          <ul className="absolute right-0 z-10 mt-2 w-40 rounded border border-gray-200 bg-white p-2 shadow">
            {user ? (
              <>
                <li><Link to="/profile" className={menuItem}>Profile</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`w-full text-left ${menuItem}`}
                  >
                    Log out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li><Link to="/login" className={menuItem}>Log in</Link></li>
                <li><Link to="/register" className={menuItem}>Register</Link></li>
              </>
            )}
          </ul>
        </details>
      </nav>
    </header>
  )
}