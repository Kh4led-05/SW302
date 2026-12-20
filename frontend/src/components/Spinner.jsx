export default function Spinner({ label = "Loading..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-12"
      role="status"
      aria-live="polite"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-acc" />
      <span className="text-sm text-gray-500">{label}</span>
    </div>
  )
}