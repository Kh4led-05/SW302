import { useState } from "react"
import ProfileSettings from "../components/ProfileSettings"
import AccountSettings from "../components/AccountSettings"
import NotificationSettings from "../components/NotificationSettings"
import { SETTINGS_SECTIONS } from "../data/settingsData"

const sectionComponents = {
  profile: ProfileSettings,
  account: AccountSettings,
  notifications: NotificationSettings,
}

export default function Settings() {
  const [activeSection, setActiveSection] = useState("profile")
  const ActiveSection = sectionComponents[activeSection]

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-bold tracking-widest text-green-800 uppercase">Preferences</p>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mt-2">Settings</h1>
        <p className="text-neutral-600 mt-3">Manage your account and application preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row md:items-start gap-4">
        <nav aria-label="Settings sections" className="w-full md:w-44 shrink-0 bg-white border border-neutral-200 rounded-xl p-2">
          <ul className="flex md:block overflow-x-auto whitespace-nowrap font-semibold text-neutral-600">
            {SETTINGS_SECTIONS.map((section) => {
              const isActive = section.id === activeSection
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setActiveSection(section.id)}
                    className={`block w-full text-left px-3 py-3 rounded-md focus:outline focus:outline-2 focus:outline-green-800 ${isActive ? "bg-green-50 text-green-800" : "hover:bg-neutral-100"}`}
                  >
                    {section.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex-1 min-w-0">
          <ActiveSection />
        </div>
      </div>
    </div>
  )
}
