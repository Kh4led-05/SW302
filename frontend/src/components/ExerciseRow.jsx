const inputClass = "w-full border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-800"

export default function ExerciseRow({ exercise, index, errors = {}, onChange, onEdit, onDelete }) {
  function numberCell(name, label) {
    return (
      <td className="px-2 py-3">
        <input
          type="number"
          aria-label={`${label} for ${exercise.name}`}
          aria-invalid={Boolean(errors[name])}
          title={errors[name]}
          value={exercise[name]}
          onChange={(event) => onChange(exercise.id, name, event.target.value)}
          className={`${inputClass} ${errors[name] ? "border-red-600" : "border-neutral-300"}`}
        />
      </td>
    )
  }

  return (
    <tr className="bg-neutral-100">
      <td className="px-3 py-3 rounded-l-lg whitespace-nowrap">
        <span className="text-xs font-bold text-green-800 mr-3">{String(index + 1).padStart(2, "0")}</span>
        <span className="font-semibold">{exercise.name}</span>
      </td>
      {numberCell("sets", "Sets")}
      {numberCell("reps", "Reps")}
      {numberCell("rest", "Rest seconds")}
      <td className="px-2 py-3 rounded-r-lg">
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`Edit ${exercise.name}`}
            onClick={() => onEdit(exercise)}
            className="rounded p-2 text-neutral-500 hover:bg-neutral-200 focus:outline focus:outline-2 focus:outline-green-800"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 4l5 5L9 20H4v-5z" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={`Delete ${exercise.name}`}
            onClick={() => onDelete(exercise)}
            className="rounded p-2 text-red-700 hover:bg-red-50 focus:outline focus:outline-2 focus:outline-red-700"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h16M9 6V4h6v2M6 6l1 14h10l1-14M10 10v6M14 10v6" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  )
}
