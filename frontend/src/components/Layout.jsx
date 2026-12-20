import { useState } from "react"
import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

export default function Layout() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))

  function toggleTheme() {
    const next = !dark
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem("fitplan_theme", next ? "dark" : "light")
    } catch {
      return setDark(next)
    }
    setDark(next)
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="relative bg-gray-300 px-16 py-6 text-center font-semibold">
        <p className="text-acc-dark">Fitness Workout - by ali, kareem, saif, and khaled</p>
        <a
          href="https://github.com/Kh4led-05/SW302.git"
          className="mt-1 inline-block text-blk underline hover:text-acc-dark focus:outline focus:outline-2 focus:outline-blk"
        >
          https://github.com/Kh4led-05/SW302.git
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          aria-pressed={dark}
          className="absolute bottom-4 right-4 rounded-full p-1 text-blk focus:outline focus:outline-2 focus:outline-blk"
        >
          {dark ? (
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          )}
        </button>
      </footer>
    </div>
  )
}