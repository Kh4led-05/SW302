import { Link } from "react-router-dom"

const fallbackImage = "/images/placeholder.svg"

export default function ExerciseCard({ id, name, muscle, equipment, difficulty, image, onEdit, onDelete }) {
  const badge = difficulty === "Advanced" ? "bg-acc-dark text-white" : "bg-green-300 text-acc-dark"
  const smallButton = "rounded-lg border px-3 py-2 text-sm font-semibold focus:outline focus:outline-2 focus:outline-offset-2"

  function handleImageError(event) {
    event.currentTarget.onerror = null
    event.currentTarget.src = fallbackImage
  }

  return (
    <li>
      <article className="flex h-full flex-col rounded-xl border border-gray-200 p-3 shadow-sm">
        <img
          src={image}
          alt=""
          onError={handleImageError}
          className="h-36 w-full rounded-lg bg-orange-50 object-contain"
        />
        <h3 className="mt-3 font-bold text-blk">
          <Link to={`/exercises/${id}`} className="hover:underline focus:outline focus:outline-2 focus:outline-acc">{name}</Link>
        </h3>
        <p className="text-sm text-gray-500">{muscle} • {equipment}</p>
        <span className={`mt-1 inline-block w-fit rounded px-2 py-0.5 text-xs font-semibold ${badge}`}>{difficulty}</span>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            to={`/exercises/${id}`}
            className="flex-1 rounded-lg bg-acc px-3 py-2 text-center text-sm font-bold text-white hover:bg-acc-dark focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc"
          >
            + Add
          </Link>
          <button
            type="button"
            aria-label={`Edit ${name}`}
            onClick={onEdit}
            className={`${smallButton} border-gray-300 text-blk hover:bg-gray-100 focus:outline-acc`}
          >
            Edit
          </button>
          <button
            type="button"
            aria-label={`Delete ${name}`}
            onClick={onDelete}
            className={`${smallButton} border-red-300 text-red-700 hover:bg-red-50 focus:outline-red-700`}
          >
            Delete
          </button>
        </div>
      </article>
    </li>
  )
}