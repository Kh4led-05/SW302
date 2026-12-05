import { Link } from "react-router-dom"
import WorkoutCard from "../components/WorkoutCard"

const workouts = [
  { id: 1, title: "Full Body Strength", minutes: 35, difficulty: "Medium" },
  { id: 2, title: "Low-Impact Cardio", minutes: 25, difficulty: "Low" },
  { id: 3, title: "Core Essentials", minutes: 20, difficulty: "Medium" },
]

export default function Home() {
  return (
    <div>
      <section aria-labelledby="hero-title" className="rounded-2xl bg-acc-dark p-6 text-white md:bg-transparent md:p-0 md:text-acc-dark">
        <h1 id="hero-title" className="text-3xl font-extrabold leading-tight md:text-4xl">
          Your Fitness Journey <br className="md:hidden" />Starts Here
        </h1>
        <p className="mt-3 text-base md:max-w-xl md:text-gray-600">
          Build strength, find your next workout, and keep your progress on track.
        </p>
        <Link
          to="/exercises"
          className="mt-5 inline-block rounded-lg bg-white px-5 py-2.5 font-bold text-acc-dark hover:opacity-90 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-acc md:bg-acc-dark md:text-white"
        >
          Explore Workouts
        </Link>
      </section>

      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
        <section aria-labelledby="featured-title" className="md:col-span-2">
          <div className="flex items-center justify-between">
            <h2 id="featured-title" className="text-xl font-bold text-blk">Featured Workouts</h2>
            <Link to="/exercises" className="hidden text-sm font-semibold text-acc-dark hover:underline focus:outline focus:outline-2 focus:outline-acc md:inline">
              View all
            </Link>
          </div>

          <ul className="mt-4 space-y-3">
            {workouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                title={workout.title}
                minutes={workout.minutes}
                difficulty={workout.difficulty}
              />
            ))}
          </ul>
        </section>

        <section aria-labelledby="overview-title">
          <div className="flex items-center justify-between">
            <h2 id="overview-title" className="text-xl font-bold text-blk">Compact Overview</h2>
            <span className="hidden rounded-full bg-acc-dark px-2 py-0.5 text-xs font-bold text-white md:inline">4-day streak</span>
          </div>

          <div className="mt-4 rounded-2xl bg-acc-dark p-5 text-white">
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs uppercase tracking-wide opacity-80">Completed workouts</dt>
                <dd className="mt-1 text-3xl font-extrabold">24</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide opacity-80">Active minutes</dt>
                <dd className="mt-1 text-3xl font-extrabold">640</dd>
              </div>
            </dl>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Weekly progress</span><span>4 / 5</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-white/30" role="progressbar" aria-valuenow="4" aria-valuemin="0" aria-valuemax="5" aria-label="Weekly progress">
                <div className="h-full w-4/5 rounded-full bg-white"></div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 md:hidden">
              <span className="h-10 w-10 rounded-full bg-white/20" aria-hidden="true"></span>
              <div>
                <p className="text-sm font-bold">4-day streak</p>
                <p className="text-xs opacity-80">Keep it up!</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}