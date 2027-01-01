import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SacredGeometryBackdrop } from "./SacredGeometry";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  breadcrumb: string;
  breadcrumbPath?: string;
  variant?: "split" | "centered" | "editorial";
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  artwork?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Server-rendered PageHero:
 * - Zero SSR `opacity: 0` (immediate LCP paint!)
 * - Injects semantic BreadcrumbList JSON-LD
 * - Supports transparent Nusantara vector `artwork` (zero black boxes in Light Mode)
 */
export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumb,
  breadcrumbPath = "/",
  variant,
  imageSrc,
  imageAlt,
  imageCaption,
  artwork,
  children,
}: PageHeroProps) {
  const hasVisual = Boolean(artwork || imageSrc);
  const mode = variant ?? (hasVisual ? "split" : "editorial");
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: breadcrumb, path: breadcrumbPath },
  ]);

  return (
    <section className="bg-cosmic-glow relative overflow-hidden pt-24 pb-12 sm:pt-30 sm:pb-16 lg:pt-34 lg:pb-18">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SacredGeometryBackdrop className="absolute -top-24 right-0 h-[500px] w-[500px] opacity-[0.06]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Semantic Breadcrumb */}
        <nav
          aria-label="Jejak halaman"
          className={`mb-5 ${mode === "centered" ? "flex justify-center" : ""}`}
        >
          <ol className="flex items-center gap-1.5 font-sans text-xs text-[var(--text-muted)]">
            <li>
              <Link href="/" className="hover:text-[var(--accent-gold-ink)]">
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li
              aria-current="page"
              className="font-medium text-[var(--accent-gold-ink)]"
            >
              {breadcrumb}
            </li>
          </ol>
        </nav>

        {mode === "split" && hasVisual && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {eyebrow}
              </span>

              <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-[var(--text-primary)]">
                {title}{" "}
                {highlight && (
                  <span className="italic text-[var(--accent-gold-ink)]">
                    {highlight}
                  </span>
                )}
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-lg">
                {subtitle}
              </p>

              {children && <div className="mt-7">{children}</div>}
            </div>

            <div className="lg:col-span-5">
              <div className="surface-card overflow-hidden rounded-3xl p-4 sm:p-5">
                {artwork ? (
                  <div className="flex items-center justify-center rounded-2xl bg-[var(--bg-secondary)]/55 p-3">
                    {artwork}
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <img
                      src={imageSrc}
                      alt={imageAlt ?? title}
                      width={1344}
                      height={756}
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                {imageCaption && (
                  <div className="mt-3 px-1 text-center font-sans text-xs text-[var(--text-muted)]">
                    {imageCaption}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {mode === "editorial" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {eyebrow}
              </span>
              <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-[var(--text-primary)]">
                {title}{" "}
                {highlight && (
                  <span className="italic text-[var(--accent-gold-ink)]">
                    {highlight}
                  </span>
                )}
              </h1>
              {children && <div className="mt-7">{children}</div>}
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
              <p className="text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-lg">
                {subtitle}
              </p>
            </div>
          </div>
        )}

        {mode === "centered" && (
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
              {eyebrow}
            </span>
            <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-[var(--text-primary)]">
              {title}{" "}
              {highlight && (
                <span className="italic text-[var(--accent-gold-ink)]">
                  {highlight}
                </span>
              )}
            </h1>
            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-lg">
              {subtitle}
            </p>
            {children && <div className="mt-7">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
