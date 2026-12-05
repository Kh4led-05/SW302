import { DAYS, DAY_NAMES } from "../data/routineData"

export default function DayTabs({ days, selectedDay, onSelect }) {
  return (
    <div role="group" aria-label="Workout days" className="grid grid-cols-7 border border-neutral-200 rounded-lg overflow-hidden text-center text-sm md:text-base mb-6">
      {DAYS.map((day, index) => {
        const count = days[day].length
        const isSelected = day === selectedDay
        return (
          <button
            key={day}
            type="button"
            aria-pressed={isSelected}
            aria-label={`${DAY_NAMES[day]}, ${count === 0 ? "rest day" : `${count} exercise${count === 1 ? "" : "s"}`}`}
            onClick={() => onSelect(day)}
            className={`py-2 md:py-3 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-green-800 ${index > 0 ? "border-l border-neutral-200" : ""} ${isSelected ? "bg-green-800 text-white" : "hover:bg-neutral-50"}`}
          >
            <span className="block font-semibold">{day}</span>
            <span className={`block text-xs mt-1 ${isSelected ? "" : "text-neutral-500"}`}>{count === 0 ? "—" : count}</span>
          </button>
        )
      })}
    </div>
  )
}
