import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import WorkoutCard from "../components/WorkoutCard";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import { getExercises, getWorkouts } from "../services/api";
import { useAuth } from "../context/AuthContext";

const WEEKLY_GOAL = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

const dayKey = (d) => new Date(d).toLocaleDateString("en-CA"); // YYYY-MM-DD

function computeStats(workouts) {
  const completed = workouts.length;
  const activeMinutes = workouts.reduce(
    (sum, w) => sum + (Number(w.minutes) || 0),
    0,
  ); // ADJUST

  const weekAgo = Date.now() - 7 * DAY_MS;
  const thisWeek = workouts.filter(
    (w) => new Date(w.date).getTime() >= weekAgo,
  ).length; // ADJUST

  const days = new Set(workouts.map((w) => dayKey(w.date))); // ADJUST
  let streak = 0;
  let cursor = Date.now();
  if (!days.has(dayKey(cursor))) cursor -= DAY_MS; // today not logged yet, streak is still alive
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor -= DAY_MS;
  }

  return { completed, activeMinutes, thisWeek, streak };
}

export default function Home() {
  const { user } = useAuth();
  const [exercises, setExercises] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getExercises(),
      user ? getWorkouts(user.id) : Promise.resolve([]),
    ])
      .then(([ex, wo]) => {
        if (cancelled) return;
        setExercises(ex);
        setWorkouts(wo);
        setError(null);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message || "Something went wrong");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id, reloadKey]); // eslint-disable-line react-hooks/exhaustive-deps

  function retry() {
    setLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  }

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const featured = exercises.slice(0, 3);
  const { completed, activeMinutes, thisWeek, streak } = computeStats(workouts);
  const progressPct = Math.min(100, (thisWeek / WEEKLY_GOAL) * 100);

  return (
    <div>
      <section
        aria-labelledby="hero-title"
        className="rounded-2xl bg-acc-dark p-6 text-white md:bg-transparent md:p-0 md:text-acc-dark"
      >
        <h1
          id="hero-title"
          className="text-3xl font-extrabold leading-tight md:text-4xl"
        >
          Your Fitness Journey <br className="md:hidden" />
          Starts Here
        </h1>
        <p className="mt-3 text-base md:max-w-xl md:text-gray-600">
          Build strength, find your next workout, and keep your progress on
          track.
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
            <h2 id="featured-title" className="text-xl font-bold text-blk">
              Featured Workouts
            </h2>
            <Link
              to="/exercises"
              className="hidden text-sm font-semibold text-acc-dark hover:underline focus:outline focus:outline-2 focus:outline-acc md:inline"
            >
              View all
            </Link>
          </div>

          {featured.length === 0 ? (
            <p className="mt-4 text-gray-600">
              No workouts available yet. Check back soon!
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {featured.map((ex) => (
                <WorkoutCard
                  key={ex.id}
                  title={ex.name}
                  subtitle={`${ex.muscle} • ${ex.equipment}`}
                  difficulty={ex.difficulty}
                />
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="overview-title">
          <div className="flex items-center justify-between">
            <h2 id="overview-title" className="text-xl font-bold text-blk">
              Compact Overview
            </h2>
            {streak > 0 && (
              <span className="hidden rounded-full bg-acc-dark px-2 py-0.5 text-xs font-bold text-white md:inline">
                {streak}-day streak
              </span>
            )}
          </div>

          <div className="mt-4 rounded-2xl bg-acc-dark p-5 text-white">
            {!user ? (
              <p className="text-sm">
                <Link to="/login" className="font-bold underline">
                  Log in
                </Link>{" "}
                to track your workouts and progress.
              </p>
            ) : workouts.length === 0 ? (
              <p className="text-sm">
                No workouts logged yet. Complete your first one to see your
                progress here!
              </p>
            ) : (
              <>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs uppercase tracking-wide opacity-80">
                      Completed workouts
                    </dt>
                    <dd className="mt-1 text-3xl font-extrabold">
                      {completed}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide opacity-80">
                      Active minutes
                    </dt>
                    <dd className="mt-1 text-3xl font-extrabold">
                      {activeMinutes}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>Weekly progress</span>
                    <span>
                      {thisWeek} / {WEEKLY_GOAL}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-2 w-full rounded-full bg-white/30"
                    role="progressbar"
                    aria-valuenow={thisWeek}
                    aria-valuemin="0"
                    aria-valuemax={WEEKLY_GOAL}
                    aria-label="Weekly progress"
                  >
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: `${progressPct}%` }}
                    ></div>
                  </div>
                </div>

                {streak > 0 && (
                  <div className="mt-5 flex items-center gap-3 md:hidden">
                    <span
                      className="h-10 w-10 rounded-full bg-white/20"
                      aria-hidden="true"
                    ></span>
                    <div>
                      <p className="text-sm font-bold">{streak}-day streak</p>
                      <p className="text-xs opacity-80">Keep it up!</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
