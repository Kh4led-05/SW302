export default function ErrorMessage({ message, onRetry }) {
  return (
    <div
      className="mx-auto my-8 max-w-md rounded-lg border border-red-200 bg-red-50 p-6 text-center"
      role="alert"
    >
      <p className="mb-4 text-sm font-medium text-red-700">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Try again
        </button>
      )}
    </div>
  )
}