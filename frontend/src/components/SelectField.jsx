export default function SelectField({ id, label, error, options, placeholder, className = "", ...selectProps }) {
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold mb-2">{label}</label>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full border rounded-md px-3 py-2.5 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-green-800 ${error ? "border-red-600" : "border-neutral-300"}`}
        {...selectProps}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {error && <p id={errorId} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}
