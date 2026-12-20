export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export const DAY_NAMES = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
}

export const MEMBERS = ["Sarah Ahmed", "Omar Hassan", "Mona Ali", "Youssef Ibrahim"]
export const GOALS = ["Strength", "Hypertrophy", "Endurance", "Weight Loss"]
export const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"]

export const EXERCISE_LIBRARY = [
  "Barbell Squat",
  "Walking Lunges",
  "Leg Press",
  "Romanian Deadlift",
  "Leg Curl",
  "Calf Raise",
  "Bench Press",
  "Push-up",
  "Pull-up",
  "Plank",
]

export const defaultRoutine = {
  name: "Lower Body Strength",
  member: "Sarah Ahmed",
  goal: "Strength",
  difficulty: "Intermediate",
  weeks: "8",
  days: {
    Mon: [
      { id: "mon-1", name: "Barbell Squat", sets: "4", reps: "8", rest: "90" },
      { id: "mon-2", name: "Walking Lunges", sets: "3", reps: "12", rest: "60" },
      { id: "mon-3", name: "Leg Press", sets: "3", reps: "10", rest: "60" },
    ],
    Tue: [],
    Wed: [
      { id: "wed-1", name: "Romanian Deadlift", sets: "4", reps: "8", rest: "90" },
      { id: "wed-2", name: "Leg Curl", sets: "3", reps: "12", rest: "60" },
      { id: "wed-3", name: "Calf Raise", sets: "4", reps: "15", rest: "45" },
      { id: "wed-4", name: "Plank", sets: "3", reps: "1", rest: "60" },
    ],
    Thu: [],
    Fri: [
      { id: "fri-1", name: "Barbell Squat", sets: "5", reps: "5", rest: "120" },
      { id: "fri-2", name: "Leg Press", sets: "3", reps: "12", rest: "60" },
      { id: "fri-3", name: "Calf Raise", sets: "3", reps: "20", rest: "45" },
    ],
    Sat: [],
    Sun: [],
  },
}
export const emptyRoutine = {
  name: "",
  member: "",
  goal: "",
  difficulty: "",
  weeks: "",
  days: { Mon: [], Tue: [], Wed: [], Thu: [], Fri: [], Sat: [], Sun: [] },
}