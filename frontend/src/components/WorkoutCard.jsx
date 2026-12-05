export default function WorkoutCard({ title, minutes, difficulty }) {
  return (
    <li className="flex items-start justify-between rounded-xl border border-gray-200 bg-white p-4">
      <div>
        <h3 className="font-bold text-blk">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">
          <span className="md:hidden">{minutes} min</span>
          <span className="hidden md:inline">Difficulty: {difficulty}</span>
        </p>
      </div>
      <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
        <span className="md:hidden">{difficulty}</span>
        <span className="hidden md:inline">{minutes} min</span>
      </span>
    </li>
  )
}