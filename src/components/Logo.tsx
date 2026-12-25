/** A milestone with a road running up it. */
export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M6 38V18a14 14 0 0 1 28 0v20z" fill="#f7ecdc" stroke="#6a6570" strokeWidth="2" />
      <path d="M7 17.5a13 13 0 0 1 26 0z" fill="#e79fb6" />
      <path d="M17.5 21h5L27 37H13z" fill="#5a209f" />
      <path d="M20 23v3m0 3v5" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}
