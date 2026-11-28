export default function BrandLogo({ inverted = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-200 ${
          inverted
            ? 'bg-sand-50/10 text-sand-50 ring-1 ring-sand-50/20'
            : 'bg-ocean-900 text-sand-50 shadow-sm'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="16"
            cy="16"
            r="12"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeOpacity="0.85"
          />
          <path
            d="M16 7.5L18.8 14.2L24.5 16L18.8 17.8L16 24.5L13.2 17.8L7.5 16L13.2 14.2L16 7.5Z"
            fill="#47aa82"
          />
          <circle cx="16" cy="16" r="2.2" fill="#faf8f4" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-semibold tracking-tight ${
              inverted ? 'text-sand-50' : 'text-ocean-950'
            }`}
          >
            Ceylon<span className={inverted ? 'text-tropical-300' : 'text-tropical-600'}>Compass</span>
          </span>
        </span>
      )}
    </span>
  );
}
