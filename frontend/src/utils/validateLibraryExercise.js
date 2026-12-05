export default function validateLibraryExercise(exercise) {
  const errors = {}
  const name = exercise.name.trim()

  if (name === "") errors.name = "Enter an exercise name."
  else if (name.length < 3) errors.name = "Name must be at least 3 characters."
  else if (name.length > 40) errors.name = "Name must be 40 characters or fewer."

  if (!exercise.muscle) errors.muscle = "Choose a muscle group."
  if (!exercise.equipment) errors.equipment = "Choose the equipment."
  if (!exercise.difficulty) errors.difficulty = "Choose a difficulty."

  return errors
}