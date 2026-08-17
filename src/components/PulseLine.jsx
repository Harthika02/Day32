/** The signature graphic: a flat monitor line that spikes once, mid-line. */
export default function PulseLine({ className = "" }) {
  return (
    <svg
      className={`pulse-line ${className}`}
      viewBox="0 0 600 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="pulse-line-path"
        d="M0,60 L172,60 L196,60 L214,14 L234,108 L252,40 L266,60 L600,60"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
