"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pagesData } from "@/config/pages";

const categories = [
  "Semua",
  "Pembelajaran",
  "Pertumbuhan Diri",
  "Kreativitas",
  "Komunitas",
  "Kolaborasi",
] as const;

export function InteractiveProgramsFilter() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? pagesData.programs
      : pagesData.programs.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                active
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] font-semibold text-[#091a2e]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Program Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((prog) => (
            <motion.article
              key={prog.number}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              className="surface-card flex h-full flex-col justify-between rounded-2xl p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-2xl font-medium text-[var(--accent-gold)]">
                    {prog.number}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-teal)]">
                    {prog.category}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {prog.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {prog.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                {prog.formats.map((f) => (
                  <span
                    key={f}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-2.5 py-1 text-[11px] text-[var(--text-muted)]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
