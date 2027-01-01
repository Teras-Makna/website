"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/i18n/LocaleProvider";

interface ProgramItem {
  number: string;
  title: string;
  category: string;
  description: string;
  formats: string[];
}

const categories = [
  "Semua",
  "Pembelajaran",
  "Pertumbuhan Diri",
  "Daya Cipta",
  "Paguyuban",
  "Kerja Bersama",
] as const;

export function InteractiveProgramsFilter() {
  const { dict } = useLocale();
  const programs = (dict.pages as { programs?: ProgramItem[] }).programs ?? [];
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? programs
      : programs.filter((p) => p.category === selectedCategory);

  const ui = dict.ui as typeof dict.ui & {
    programCountTemplate?: string;
    programFeaturedBadge?: string;
  };
  const countText = (
    ui.programCountTemplate ??
    "Menampilkan {shown} dari {total} ragam kegiatan"
  )
    .replace("{shown}", String(filtered.length))
    .replace("{total}", String(programs.length));

  const gridClasses =
    filtered.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : filtered.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      {/* Filter Pills (>= 44px tap targets) */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "border-[var(--brand-gold-btn)] bg-[var(--brand-gold-btn)] font-semibold text-[var(--text-on-gold)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Live count readout */}
      <p
        aria-live="polite"
        className="mb-8 text-center text-xs text-[var(--text-muted)]"
      >
        {countText}
      </p>

      {/* Symmetrical Program Cards Grid (zero orphan holes at md or lg!) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className={`grid gap-6 ${gridClasses}`}
        >
          {filtered.map((prog, idx) => {
            const isFeatured = selectedCategory === "Semua" && prog.number === "04";
            const isOddTrailingMd =
              !isFeatured &&
              selectedCategory !== "Semua" &&
              filtered.length >= 3 &&
              filtered.length % 2 === 1 &&
              idx === filtered.length - 1;

            return (
              <article
                key={prog.number}
                className={`surface-card flex h-full flex-col justify-between rounded-2xl p-7 ${
                  isFeatured
                    ? "md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10 lg:border-l-2 lg:border-l-[var(--accent-gold)]"
                    : isOddTrailingMd
                      ? "md:col-span-2 lg:col-span-1"
                      : ""
                }`}
              >
                <div className={isFeatured ? "lg:flex-1" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.1em] tabular-nums text-[var(--accent-gold-ink)]">
                      {prog.number}
                      {isFeatured && ` · ${ui.programFeaturedBadge ?? "Kegiatan Utama yang Berjalan"}`}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-sans text-xs font-medium text-[var(--accent-teal)]">
                      {prog.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[var(--text-primary)]">
                    {prog.title}
                  </h3>

                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {prog.description}
                  </p>
                </div>

                <div
                  className={`mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4 ${
                    isFeatured
                      ? "lg:mt-0 lg:w-72 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                      : ""
                  }`}
                >
                  {prog.formats.map((f) => (
                    <span
                      key={f}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
