"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SacredGeometryBackdrop } from "./SacredGeometry";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  breadcrumb: string;
  variant?: "split" | "centered" | "editorial";
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumb,
  variant,
  imageSrc,
  imageAlt,
  imageCaption,
}: PageHeroProps) {
  const mode = variant ?? (imageSrc ? "split" : "editorial");

  return (
    <section className="bg-cosmic-glow relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
      <SacredGeometryBackdrop className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] opacity-[0.05]" />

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

        {mode === "split" && imageSrc && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {eyebrow}
              </span>

              <h1 className="mt-5 font-serif text-3xl leading-[1.12] font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
                {title}{" "}
                {highlight && (
                  <span className="italic text-[var(--accent-gold)]">
                    {highlight}
                  </span>
                )}
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="surface-card overflow-hidden rounded-3xl p-2 shadow-xl">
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
                {imageCaption && (
                  <div className="px-3 py-2 font-sans text-xs text-[var(--text-muted)]">
                    {imageCaption}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {mode === "editorial" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {eyebrow}
              </span>
              <h1 className="mt-5 font-serif text-3xl leading-[1.12] font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
                {title}{" "}
                {highlight && (
                  <span className="italic text-[var(--accent-gold)]">
                    {highlight}
                  </span>
                )}
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {subtitle}
              </p>
            </div>
          </motion.div>
        )}

        {mode === "centered" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
              {eyebrow}
            </span>
            <h1 className="mt-5 font-serif text-3xl leading-[1.12] font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
              {title}{" "}
              {highlight && (
                <span className="italic text-[var(--accent-gold)]">
                  {highlight}
                </span>
              )}
            </h1>
            <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {subtitle}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
