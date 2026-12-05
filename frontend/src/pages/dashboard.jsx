import StatCard from "../components/StatCard"
import ActivityItem from "../components/ActivityItem"

const stats = [
  { label: "Total Workouts", value: "24" },
  { label: "Active Minutes", value: "640" },
  { label: "Current Workout Streak", value: "4 days" },
]

const yAxis = [40, 30, 20, 10, 0]

const week = [
  { day: "Mon", minutes: 0 },
  { day: "Tue", minutes: 0 },
  { day: "Wed", minutes: 30 },
  { day: "Thu", minutes: 20 },
  { day: "Fri", minutes: 25 },
  { day: "Sat", minutes: 35 },
  { day: "Sun", minutes: 0 },
]

const recent = [
  { id: 1, title: "Full Body Strength", date: "Oct 24, 2026", minutes: 35 },
  { id: 2, title: "Low-Impact Cardio", date: "Oct 23, 2026", minutes: 25 },
  { id: 3, title: "Core Essentials", date: "Oct 22, 2026", minutes: 20 },
]

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-acc-dark">Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome back — here's a quick look at your recent progress.</p>

      <section aria-label="Summary stats" className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-5">
        <section aria-labelledby="chart-title" className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-3">
          <div className="flex items-start justify-between">
            <div>
              <h2 id="chart-title" className="text-lg font-bold text-acc-dark">Weekly Workout Activity</h2>
              <p className="mt-1 text-sm text-gray-500 md:hidden">4 workout days · minutes</p>
            </div>
            <span className="hidden rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-acc-dark md:inline">4 workout days</span>
          </div>

          <div className="mt-4 flex gap-2">
            <div className="flex h-44 flex-col justify-between pr-1 text-right text-xs text-gray-500 md:h-52" aria-hidden="true">
              {yAxis.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>

            <div className="flex-1">
              <div className="relative h-44 border-b border-gray-200 md:h-52">
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden="true">
                  {yAxis.map((tick) => (
                    <span key={tick} className={tick === 0 ? "" : "border-t border-gray-100"}></span>
                  ))}
                </div>

                <div className="relative grid h-full grid-cols-7 items-end gap-2 px-1 md:gap-4">
                  {week.map((d) =>
                    d.minutes > 0 ? (
                      <div
                        key={d.day}
                        className="rounded-t-md bg-acc-dark"
                        style={{ height: `${(d.minutes / 40) * 100}%` }}
                        title={`${d.day} - ${d.minutes} min`}
                      ></div>
                    ) : (
                      <div key={d.day}></div>
                    )
                  )}
                </div>
              </div>
              <div className="mt-2 grid grid-cols-7 gap-2 px-1 text-center text-xs text-gray-500 md:gap-4">
                {week.map((d) => (
                  <span key={d.day}>{d.day}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="recent-title" className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-2">
          <h2 id="recent-title" className="text-lg font-bold text-acc-dark">Recent Activity</h2>
          <ul className="mt-3 divide-y divide-gray-200">
            {recent.map((item) => (
              <ActivityItem key={item.id} title={item.title} date={item.date} minutes={item.minutes} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}