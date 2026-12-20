import NotificationSettings from "../components/NotificationSettings"
import WorkoutDefaultsSettings from "../components/WorkoutDefaultsSettings"
import BodyDetailsSettings from "../components/BodyDetailsSettings"

export default function Settings() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-bold tracking-widest text-green-800 uppercase">Preferences</p>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mt-2">Settings</h1>
        <p className="text-neutral-600 mt-3">Manage your application preferences.</p>
      </div>

      <div className="space-y-4">
        <NotificationSettings />
        <WorkoutDefaultsSettings />
        <BodyDetailsSettings />
      </div>
    </div>
  )
}