export const SETTINGS_SECTIONS = [
  { id: "profile", label: "Profile" },
  { id: "account", label: "Account" },
  { id: "notifications", label: "Notifications" },
]

export const defaultProfile = {
  fullName: "Sarah Ahmed",
  email: "sarah@gymfit.com",
  role: "Personal Trainer",
  photo: "",
}

export const NOTIFICATION_OPTIONS = [
  { id: "workoutReminders", label: "Workout reminders", description: "Get a reminder on days with a planned workout." },
  { id: "weeklySummary", label: "Weekly summary", description: "Receive a summary of completed workouts every Sunday." },
  { id: "newExercises", label: "New exercises", description: "Hear about exercises added to the library." },
]

export const defaultNotifications = {
  workoutReminders: true,
  weeklySummary: true,
  newExercises: false,
}
