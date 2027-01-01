import React from "react";

/**
 * Architectural arch & Kawung-inspired divider between sections.
 * Server Component (zero client JS). Dead `TerasEmblem` export removed.
 */
export function TerasArchDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex w-full max-w-4xl items-center justify-center gap-4 px-6 py-4 opacity-70 ${className}`}
    >
      <div className="h-px flex-1 bg-linear-to-r from-transparent via-[var(--border-strong)] to-[var(--accent-gold)]" />
      <svg
        viewBox="0 0 120 28"
        className="h-6 w-28 shrink-0 text-[var(--accent-gold)]"
        fill="none"
      >
        <path
          d="M10 24 C22 6, 42 6, 54 24"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path
          d="M66 24 C78 6, 98 6, 110 24"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path
          d="M36 24 C48 2, 72 2, 84 24"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="60" cy="14" r="2.6" fill="currentColor" />
        <circle cx="32" cy="16" r="1.4" fill="currentColor" opacity="0.7" />
        <circle cx="88" cy="16" r="1.4" fill="currentColor" opacity="0.7" />
      </svg>
      <div className="h-px flex-1 bg-linear-to-l from-transparent via-[var(--border-strong)] to-[var(--accent-gold)]" />
    </div>
  );
}

/**
 * Subtle Nusantara Kawung / Ceplok geometric watermark for section backgrounds.
 */
export function SacredGeometryBackdrop({
  className = "",
}: {
  className?: string;
}) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-[var(--accent-gold)] ${className}`}
    >
      <circle
        cx="200"
        cy="200"
        r="182"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="4 6"
      />
      <circle cx="200" cy="200" r="132" stroke="currentColor" strokeWidth="0.7" />
      <polygon
        points="200,68 332,200 200,332 68,200"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.75"
      />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 84 C228 118, 228 164, 200 200 C172 164, 172 118, 200 84 Z"
            stroke="currentColor"
            strokeWidth="0.65"
          />
          <circle cx="200" cy="112" r="2.2" fill="currentColor" opacity="0.55" />
        </g>
      ))}
      <circle cx="200" cy="200" r="18" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
