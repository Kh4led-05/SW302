import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

export default function Layout() {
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
          aria-label="Toggle dark mode"
          className="absolute bottom-4 right-4 rounded-full p-1 text-blk focus:outline focus:outline-2 focus:outline-blk"
        >
          <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        </button>
      </footer>
    </div>
  )
}