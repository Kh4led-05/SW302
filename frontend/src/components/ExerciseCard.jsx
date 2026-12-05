import { Link } from "react-router-dom"

export default function ExerciseCard({ id, name, muscle, equipment, difficulty, image }) {
  const badge = difficulty === "Advanced" ? "bg-acc-dark text-white" : "bg-green-300 text-acc-dark"

  return (
    <li>
      <article className="flex h-full flex-col rounded-xl border border-gray-200 p-3 shadow-sm">
        <img src={image} alt="" className="h-36 w-full rounded-lg bg-orange-50 object-contain" />
        <h3 className="mt-3 font-bold text-blk">
          <Link to={`/exercises/${id}`} className="hover:underline focus:outline focus:outline-2 focus:outline-acc">{name}</Link>
        </h3>
        <p className="text-sm text-gray-500">{muscle} • {equipment}</p>
        <span className={`mt-1 inline-block w-fit rounded px-2 py-0.5 text-xs font-semibold ${badge}`}>{difficulty}</span>
        <button type="button" className="mt-3 rounded-lg bg-acc px-3 py-2 text-sm font-bold text-white hover:bg-acc-dark focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc">+ Add</button>
      </article>
    </li>
  )
}