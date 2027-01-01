"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, ArrowRight } from "lucide-react";
import { pagesData } from "@/config/pages";

export function InteractiveSpacesExplorer() {
  const spaces = pagesData.ecosystemSpaces;
  const [selectedId, setSelectedId] = useState<string>(spaces[0].id);

  const active = spaces.find((s) => s.id === selectedId) ?? spaces[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* 6 Spaces Grid Selector */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
        {spaces.map((space) => {
          const isSelected = space.id === selectedId;
          return (
            <button
              key={space.id}
              type="button"
              onClick={() => setSelectedId(space.id)}
              className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                isSelected
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] shadow-[0_0_24px_var(--glow-gold)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-lg font-semibold text-[var(--accent-gold)]">
                  {space.number}
                </span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform ${
                    isSelected
                      ? "translate-x-0.5 text-[var(--accent-gold)]"
                      : "text-[var(--text-muted)] group-hover:translate-x-0.5"
                  }`}
                />
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                  {space.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {space.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Space Detail Showcase */}
      <div className="surface-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-6">
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[var(--accent-teal-soft)] blur-3xl" />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative flex h-full flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  <Sparkles className="h-3 w-3" />
                  Ruang {active.number} · dari 06
                </span>
              </div>

              <h3 className="mt-5 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {active.title}
              </h3>

              <p className="mt-2 font-serif text-lg italic text-[var(--accent-gold)]">
                &ldquo;{active.tagline}&rdquo;
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {active.description}
              </p>

              <div className="mt-6">
                <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Topik Eksplorasi Utama
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-3 py-1 text-xs text-[var(--text-primary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <div className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)]">
                <Compass className="h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                <span>{active.connection}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
