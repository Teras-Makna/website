"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";

/**
 * Distinct Horizontal Architectural Tabs + Full-Width Editorial Showcase
 * (so /ekosistem feels completely different from Beranda's split layout).
 */
function InteractiveSpacesInner() {
  const spaces = pagesData.ecosystemSpaces;
  const searchParams = useSearchParams();
  const [selectedId, setSelectedId] = useState<string>(spaces[0].id);

  useEffect(() => {
    const param = searchParams.get("space");
    if (param && spaces.some((s) => s.id === param)) {
      setSelectedId(param);
    }
  }, [searchParams, spaces]);

  const active = spaces.find((s) => s.id === selectedId) ?? spaces[0];

  return (
    <div className="space-y-6">
      {/* Horizontal Scrollable Architectural Tab Strip */}
      <div
        role="tablist"
        aria-label="Enam ruang pertumbuhan Teras Makna"
        className="flex gap-2 overflow-x-auto pb-2"
      >
        {spaces.map((space) => {
          const isSelected = space.id === selectedId;
          return (
            <button
              key={space.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(space.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                isSelected
                  ? "border-[var(--brand-gold-btn)] bg-[var(--brand-gold-btn)] font-semibold text-[var(--text-on-gold)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="mr-1.5 font-mono text-xs opacity-80">
                {space.number}
              </span>
              {space.title}
            </button>
          );
        })}
      </div>

      {/* Full-Width 12-Col Editorial Showcase */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="surface-card relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12"
      >
        <div
          aria-hidden="true"
          className="ambient-teal-orb pointer-events-none absolute -top-24 -right-24 h-72 w-72"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ruang {active.number} dari 06
              </span>

              <h3 className="mt-5 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {active.title}
              </h3>

              <p className="mt-2 font-serif text-xl italic text-[var(--accent-gold)]">
                &ldquo;{active.tagline}&rdquo;
              </p>

              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
                {active.description}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
              <div>
                <div className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Topik Eksplorasi Utama
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[var(--border-subtle)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <Compass
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                  aria-hidden="true"
                />
                <span>{active.connection}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function InteractiveSpacesExplorer() {
  return (
    <Suspense
      fallback={
        <div className="surface-card rounded-3xl p-8 text-sm text-[var(--text-muted)]">
          Memuat ruang pertumbuhan...
        </div>
      }
    >
      <InteractiveSpacesInner />
    </Suspense>
  );
}
