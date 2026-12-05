import useLocalStorage from "../hooks/useLocalStorage"
import SectionCard from "./SectionCard"
import { NOTIFICATION_OPTIONS, defaultNotifications } from "../data/settingsData"

export default function NotificationSettings() {
  const [notifications, setNotifications] = useLocalStorage("fitplan-notifications", defaultNotifications)

  function toggle(id) {
    setNotifications({ ...notifications, [id]: !notifications[id] })
  }

  return (
    <SectionCard number="03" title="Notifications" description="Choose what we let you know about. Changes save automatically.">
      <ul className="divide-y divide-neutral-200">
        {NOTIFICATION_OPTIONS.map((option) => (
          <li key={option.id} className="flex items-start justify-between gap-4 py-4">
            <label htmlFor={`notify-${option.id}`} className="cursor-pointer">
              <span className="block font-semibold">{option.label}</span>
              <span className="block text-sm text-neutral-600">{option.description}</span>
            </label>
            <input
              id={`notify-${option.id}`}
              type="checkbox"
              checked={notifications[option.id]}
              onChange={() => toggle(option.id)}
              className="mt-1 w-5 h-5 shrink-0 cursor-pointer accent-green-800"
            />
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
