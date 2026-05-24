/**
 * Brand logo for the app — small SVG mark + wordmark.
 */
export default function Logo({ className = '' }) {
  return (
    <a href="#top" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-soft">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M7 4h7l4 4v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M14 4v4h4" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path
            d="M8.5 12.5h7M8.5 16h7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="font-extrabold text-lg sm:text-xl tracking-tight">
        Doc<span className="bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">Morph</span>
      </span>
    </a>
  );
}
