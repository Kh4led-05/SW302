import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"
import SectionCard from "./SectionCard"
import { NOTIFICATION_OPTIONS, defaultNotifications } from "../data/settingsData"

export default function NotificationSettings() {
  const { user, updateProfile } = useAuth()
  const { showToast } = useToast()
  const [saving, setSaving] = useState(false)
  const notifications = { ...defaultNotifications, ...user.notifications }

  async function toggle(id) {
    const next = { ...notifications, [id]: !notifications[id] }
    setSaving(true)
    try {
      await updateProfile({ notifications: next })
      showToast("Notification settings saved.")
    } catch (error) {
      showToast(error.message, "error")
    } finally {
      setSaving(false)
    }
  }

  return (
    <SectionCard number="01" title="Notifications" description="Choose what we let you know about. Changes save automatically.">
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
              disabled={saving}
              onChange={() => toggle(option.id)}
              className="mt-1 w-5 h-5 shrink-0 cursor-pointer accent-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}