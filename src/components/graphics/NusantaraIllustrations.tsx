import React from "react";

interface IllustrationProps {
  className?: string;
  label?: string;
}

/**
 * Modern Nusantara Architectural Ink & Linocut SVGs:
 * - Zero dark-box artifacts in Light Mode (transparent ground, adapts via CSS vars)
 * - Grounded Javanese/Indonesian motifs (Joglo pendopo, Papat Kiblat Lima Pancer,
 *   Bengawan Solo contours, Kayangan Api flame, Kawung geometry)
 * - Lightweight crisp vectors (~2-4 KB each vs 80-110 KB AI raster plates)
 */
export function PendopoNusantaraSvg({
  className = "w-full h-auto",
  label = "Ilustrasi arsitektur ink pendopo Joglo terbuka dan motif Kawung Teras Makna",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={className}
    >
      {/* Subtle Kawung halo behind Joglo */}
      <g className="text-[var(--accent-gold)]" opacity="0.22" stroke="currentColor" strokeWidth="1.2">
        <circle cx="320" cy="188" r="148" strokeDasharray="4 6" />
        <circle cx="320" cy="188" r="112" />
        <path d="M320 76 C352 108, 352 156, 320 188 C288 156, 288 108, 320 76 Z" />
        <path d="M320 300 C352 268, 352 220, 320 188 C288 220, 288 268, 320 300 Z" />
        <path d="M208 188 C240 156, 288 156, 320 188 C288 220, 240 220, 208 188 Z" />
        <path d="M432 188 C400 156, 352 156, 320 188 C352 220, 400 220, 432 188 Z" />
      </g>

      {/* Horizon & terrace contour lines */}
      <g className="text-[var(--accent-teal)]" stroke="currentColor" strokeWidth="1.25" opacity="0.45">
        <path d="M40 340 H600" />
        <path d="M84 358 H556" opacity="0.7" />
        <path d="M136 376 H504" opacity="0.45" />
      </g>

      {/* Architectural Joglo roof (Tajug / Brunjung silhouette) */}
      <g className="text-[var(--accent-gold-ink)]" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Crown ridge */}
        <line x1="278" y1="88" x2="362" y2="88" strokeWidth="3.2" />
        <circle cx="276" cy="88" r="3" fill="currentColor" />
        <circle cx="364" cy="88" r="3" fill="currentColor" />
        <circle cx="320" cy="70" r="4" fill="currentColor" opacity="0.85" />
        <line x1="320" y1="74" x2="320" y2="88" strokeWidth="2" />

        {/* Upper Brunjung roof */}
        <path
          d="M278 88 L224 166 H416 L362 88"
          strokeWidth="2.6"
          fill="var(--accent-gold-soft)"
        />
        {/* Vertical carved ribs */}
        <line x1="296" y1="88" x2="264" y2="166" strokeWidth="1.2" opacity="0.6" />
        <line x1="320" y1="88" x2="320" y2="166" strokeWidth="1.2" opacity="0.6" />
        <line x1="344" y1="88" x2="376" y2="166" strokeWidth="1.2" opacity="0.6" />

        {/* Lower sweeping eaves (Emperan) */}
        <path
          d="M224 166 C188 186, 148 198, 102 204 L116 218 H524 L538 204 C492 198, 452 186, 416 166"
          strokeWidth="2.6"
          fill="var(--bg-card)"
        />
        <line x1="146" y1="210" x2="494" y2="210" strokeWidth="1.2" opacity="0.45" />
      </g>

      {/* Open Soko Guru teak pillars & welcoming terrace arches */}
      <g className="text-[var(--text-primary)]" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer pillars */}
        <rect x="150" y="218" width="12" height="106" strokeWidth="2" />
        <rect x="478" y="218" width="12" height="106" strokeWidth="2" />
        {/* Inner Soko Guru pillars */}
        <rect x="234" y="218" width="14" height="106" strokeWidth="2.2" fill="var(--accent-gold-soft)" />
        <rect x="392" y="218" width="14" height="106" strokeWidth="2.2" fill="var(--accent-gold-soft)" />

        {/* Umpak stone pedestals */}
        <path d="M144 324 H168 L172 340 H140 Z" strokeWidth="1.8" />
        <path d="M226 324 H256 L262 340 H220 Z" strokeWidth="2" />
        <path d="M384 324 H414 L420 340 H378 Z" strokeWidth="2" />
        <path d="M472 324 H496 L500 340 H468 Z" strokeWidth="1.8" />

        {/* Subtle geometric beam lintel */}
        <line x1="162" y1="238" x2="478" y2="238" strokeWidth="1.4" opacity="0.55" />
        <path d="M248 238 C276 266, 364 266, 392 238" strokeWidth="1.6" className="text-[var(--accent-gold)]" opacity="0.7" />
      </g>

      {/* Stylized gathering circle inside the open terrace (5 humble ink figures) */}
      <g className="text-[var(--accent-teal)]" fill="currentColor" opacity="0.82">
        <circle cx="282" cy="294" r="7" />
        <path d="M270 324 C270 309, 294 309, 294 324 Z" />
        <circle cx="320" cy="288" r="8" className="text-[var(--accent-gold)]" />
        <path d="M306 324 C306 306, 334 306, 334 324 Z" className="text-[var(--accent-gold)]" />
        <circle cx="358" cy="294" r="7" />
        <path d="M346 324 C346 309, 370 309, 370 324 Z" />
      </g>

      {/* Raised platform foundation */}
      <rect x="116" y="324" width="408" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" className="text-[var(--text-primary)]" opacity="0.65" />

      {/* Caption flourish */}
      <g className="text-[var(--accent-gold-ink)]" opacity="0.75">
        <circle cx="320" cy="396" r="2.5" fill="currentColor" />
        <line x1="250" y1="396" x2="306" y2="396" stroke="currentColor" strokeWidth="1" />
        <line x1="334" y1="396" x2="390" y2="396" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function PapatKiblatSvg({
  className = "w-full h-auto",
  label = "Diagram vektor Papat Kiblat Lima Pancer enam ruang pertumbuhan Teras Makna",
}: IllustrationProps) {
  const nodes = [
    { angle: -90, label: "01" },
    { angle: -30, label: "02" },
    { angle: 30, label: "03" },
    { angle: 90, label: "04" },
    { angle: 150, label: "05" },
    { angle: 210, label: "06" },
  ];

  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={className}
    >
      {/* Concentric cosmology rings */}
      <g className="text-[var(--accent-gold)]" stroke="currentColor" opacity="0.28">
        <circle cx="280" cy="220" r="184" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="280" cy="220" r="142" strokeWidth="1.2" />
        <circle cx="280" cy="220" r="88" strokeWidth="1" strokeDasharray="2 4" />
      </g>

      {/* Papat Kiblat cardinal diamond axes */}
      <g className="text-[var(--accent-teal)]" stroke="currentColor" strokeWidth="1.2" opacity="0.48">
        <line x1="280" y1="36" x2="280" y2="404" />
        <line x1="96" y1="220" x2="464" y2="220" />
        <polygon points="280,78 422,220 280,362 138,220" />
      </g>

      {/* Six interlocking Kawung petals / spaces */}
      <g stroke="currentColor" strokeWidth="1.6" className="text-[var(--accent-gold-ink)]">
        {nodes.map((n) => {
          const rad = (n.angle * Math.PI) / 180;
          const cx = 280 + Math.cos(rad) * 114;
          const cy = 220 + Math.sin(rad) * 114;
          return (
            <g key={n.label}>
              <line
                x1="280"
                y1="220"
                x2={cx}
                y2={cy}
                strokeWidth="1.2"
                opacity="0.35"
              />
              <circle
                cx={cx}
                cy={cy}
                r="42"
                fill="var(--accent-gold-soft)"
                opacity="0.9"
              />
              <circle cx={cx} cy={cy} r="28" fill="var(--bg-card)" strokeWidth="1.5" />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                className="fill-[var(--accent-gold-ink)] font-sans text-[13px] font-semibold tracking-[0.08em]"
                stroke="none"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </g>

      {/* Central Pancer — Kesadaran */}
      <g>
        <circle
          cx="280"
          cy="220"
          r="52"
          fill="var(--bg-card)"
          stroke="currentColor"
          strokeWidth="2.4"
          className="text-[var(--accent-gold)]"
        />
        <circle
          cx="280"
          cy="220"
          r="40"
          fill="var(--accent-teal-soft)"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-[var(--accent-teal)]"
        />
        <text
          x="280"
          y="216"
          textAnchor="middle"
          className="fill-[var(--text-primary)] font-display text-[12px] font-semibold tracking-[0.14em]"
        >
          PANCER
        </text>
        <text
          x="280"
          y="234"
          textAnchor="middle"
          className="fill-[var(--accent-gold-ink)] font-serif text-[14px] italic"
        >
          Kesadaran
        </text>
      </g>
    </svg>
  );
}

export function AkarNusantaraSvg({
  className = "w-full h-auto",
  label = "Ilustrasi cukil garis Bengawan Solo, api abadi Kayangan Api, dan pohon jati yang tumbuh dari akar",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 680 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={className}
    >
      {/* Topographic sunrise arcs */}
      <g className="text-[var(--accent-gold)]" stroke="currentColor" opacity="0.26">
        <path d="M120 220 A220 220 0 0 1 560 220" strokeWidth="1" strokeDasharray="4 6" />
        <path d="M170 220 A170 170 0 0 1 510 220" strokeWidth="1.2" />
        <path d="M225 220 A115 115 0 0 1 455 220" strokeWidth="1" />
      </g>

      {/* Winding Bengawan Solo river contour bands */}
      <g className="text-[var(--accent-teal)]" stroke="currentColor" strokeLinecap="round" opacity="0.65">
        <path d="M24 252 C140 224, 210 284, 340 250 C470 216, 540 278, 656 246" strokeWidth="2.2" />
        <path d="M40 272 C156 246, 224 302, 348 270 C476 238, 548 296, 648 268" strokeWidth="1.4" opacity="0.7" />
        <path d="M72 294 C180 270, 240 318, 360 292 C480 266, 544 312, 624 290" strokeWidth="1" opacity="0.45" />
      </g>

      {/* Deep roots anchoring the soil */}
      <g className="text-[var(--accent-gold-ink)]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.72">
        <path d="M340 220 C338 248, 312 272, 274 288" />
        <path d="M340 220 C342 252, 368 274, 408 292" />
        <path d="M340 220 C334 256, 326 286, 316 312" opacity="0.65" />
        <path d="M340 220 C348 258, 356 286, 366 310" opacity="0.65" />
      </g>

      {/* Traditional Pendopo arch framing the rising trunk */}
      <g className="text-[var(--text-primary)]" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.75">
        <path d="M236 220 V156 C236 102, 444 102, 444 156 V220" />
        <line x1="200" y1="220" x2="480" y2="220" strokeWidth="2.2" />
      </g>

      {/* Trunk & stylized teak leaves (Jati Bojonegoro) */}
      <g className="text-[var(--accent-gold-ink)]" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M340 220 V106" />
        <path d="M340 166 C306 164, 286 142, 300 120 C320 124, 336 142, 340 166 Z" fill="var(--accent-gold-soft)" />
        <path d="M340 156 C374 154, 394 132, 380 110 C360 114, 344 132, 340 156 Z" fill="var(--accent-gold-soft)" />
        <path d="M340 128 C312 124, 300 100, 314 82 C328 88, 338 106, 340 128 Z" fill="var(--accent-gold-soft)" />
        <path d="M340 124 C368 120, 380 96, 366 78 C352 84, 342 102, 340 124 Z" fill="var(--accent-gold-soft)" />
      </g>

      {/* Subtle Kayangan Api spark at the crown */}
      <g className="text-[var(--accent-gold)]">
        <path
          d="M340 42 C352 60, 356 72, 340 86 C324 72, 328 60, 340 42 Z"
          fill="currentColor"
          opacity="0.88"
        />
        <path
          d="M340 58 C346 66, 347 73, 340 80 C333 73, 334 66, 340 58 Z"
          fill="var(--bg-primary)"
          opacity="0.9"
        />
      </g>

      {/* Delicate ink birds / wind lines representing nationwide reach */}
      <g className="text-[var(--text-muted)]" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
        <path d="M138 108 C146 100, 154 100, 160 108 C166 100, 174 100, 182 108" />
        <path d="M498 94 C505 88, 512 88, 517 94 C522 88, 529 88, 536 94" />
      </g>
    </svg>
  );
}
