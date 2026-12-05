function isWholeNumberBetween(value, min, max) {
  const number = Number(value)
  return value !== "" && Number.isInteger(number) && number >= min && number <= max
}

export default function validateExercise(exercise) {
  const errors = {}
  if (!exercise.name) errors.name = "Choose an exercise."
  if (!isWholeNumberBetween(exercise.sets, 1, 10)) errors.sets = "Sets must be a whole number from 1 to 10."
  if (!isWholeNumberBetween(exercise.reps, 1, 100)) errors.reps = "Reps must be a whole number from 1 to 100."
  if (!isWholeNumberBetween(exercise.rest, 0, 600)) errors.rest = "Rest must be 0 to 600 seconds."
  return errors
}
