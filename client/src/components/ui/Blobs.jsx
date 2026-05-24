/**
 * Decorative animated background blobs. Pure CSS-friendly absolutely-positioned
 * gradient blobs used in the hero. `aria-hidden` since they're decorative.
 */
export default function Blobs({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl animate-blob" />
      <div className="absolute -top-16 right-0 h-80 w-80 rounded-full bg-violet-400/30 blur-3xl animate-blob [animation-delay:-4s]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-400/20 blur-3xl animate-blob [animation-delay:-8s]" />
    </div>
  );
}
