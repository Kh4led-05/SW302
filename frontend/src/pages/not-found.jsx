import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-6 text-center">
      <h1 className="text-4xl font-medium text-blk">404</h1>
      <p className="mt-2 text-gray-600">This page does not exist.</p>
      <Link
        to="/"
        className="mt-4 inline-block rounded-md bg-acc-dark px-5 py-2.5 font-semibold text-white hover:bg-acc focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc-dark"
      >
        Back to home
      </Link>
    </div>
  )
}