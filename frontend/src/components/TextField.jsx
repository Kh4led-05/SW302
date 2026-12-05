export default function TextField({ id, label, error, suffix, className = "", ...inputProps }) {
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold mb-2">{label}</label>
      <div
        className={`flex border rounded-md overflow-hidden bg-white focus-within:ring-2 focus-within:ring-green-800 ${error ? "border-red-600" : "border-neutral-300"}`}
      >
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="w-full px-3 py-2.5 text-sm font-semibold focus:outline-none"
          {...inputProps}
        />
        {suffix && (
          <span className="px-4 flex items-center bg-neutral-100 border-l border-neutral-300 text-sm text-neutral-600">{suffix}</span>
        )}
      </div>
      {error && <p id={errorId} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}
