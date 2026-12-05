export default function SectionCard({ number, title, description, action, children, className = "" }) {
  const headingId = `section-${number}-title`

  return (
    <section aria-labelledby={headingId} className={`bg-white border border-neutral-200 rounded-xl p-4 md:p-6 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="w-7 h-7 shrink-0 rounded-full bg-green-50 text-green-800 text-xs font-bold flex items-center justify-center">
            {number}
          </span>
          <div>
            <h2 id={headingId} className="text-xl">{title}</h2>
            {description && <p className="text-sm text-neutral-600 mt-1">{description}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
