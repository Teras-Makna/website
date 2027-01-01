import React from "react";

export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow";
}) {
  const maxW = size === "narrow" ? "max-w-5xl" : "max-w-7xl";
  return (
    <div className={`mx-auto w-full ${maxW} px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
  headingId,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  headingId?: string;
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
        {eyebrow}
      </span>
      <h2
        id={headingId}
        className="mt-3 font-serif text-3xl font-semibold leading-tight text-balance text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function formatStepNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
