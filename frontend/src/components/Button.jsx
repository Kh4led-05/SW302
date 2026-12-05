const variants = {
  primary: "bg-green-800 text-white hover:bg-green-700",
  secondary: "bg-neutral-200 text-neutral-900 hover:bg-neutral-300",
  outline: "border-2 border-green-800 text-green-800 hover:bg-green-50",
  danger: "bg-red-700 text-white hover:bg-red-800",
}

export default function Button({ variant = "primary", type = "button", className = "", children, ...props }) {
  return (
    <button
      type={type}
      className={`rounded-md px-6 py-3 font-semibold focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-green-800 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
