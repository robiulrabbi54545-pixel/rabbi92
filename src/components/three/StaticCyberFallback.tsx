export function StaticCyberFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 420 420"
        className="absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-40"
        fill="none"
      >
        <circle
          cx="210"
          cy="210"
          r="155"
          stroke="#CBD5E1"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="210" cy="210" r="128" stroke="#E2E8F0" strokeWidth="1" />
        <ellipse
          cx="210"
          cy="210"
          rx="128"
          ry="48"
          stroke="#E91E36"
          strokeOpacity="0.35"
          strokeWidth="1"
          transform="rotate(-18 210 210)"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="52"
          ry="128"
          stroke="#94A3B8"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <path
          d="M106 168 Q 210 85 314 164"
          stroke="#E91E36"
          strokeOpacity="0.5"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="106" cy="168" r="4" fill="#E91E36" fillOpacity="0.7" />
        <circle cx="314" cy="164" r="4" fill="#E91E36" fillOpacity="0.7" />
      </svg>
    </div>
  );
}
