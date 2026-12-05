export default function ActivityItem({ title, date, minutes }) {
  return (
    <li className="flex items-center justify-between py-3">
      <div>
        <p className="font-bold text-blk">{title}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
      <span className="font-bold text-acc-dark">{minutes} min</span>
    </li>
  )
}