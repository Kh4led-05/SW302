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

export const defaultWorkoutDefaults = {
  sets: "3",
  reps: "10",
  rest: "60",
}