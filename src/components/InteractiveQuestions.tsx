"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";

export function InteractiveQuestions() {
  const questions = pagesData.home.reflectiveQuestions;
  const [selectedId, setSelectedId] = useState<string>(questions[0].id);

  const active =
    questions.find((q) => q.id === selectedId) ?? questions[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Question Selector List */}
      <div className="space-y-2.5 lg:col-span-6">
        {questions.map((item, idx) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all sm:p-5 ${
                isSelected
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] shadow-[0_0_24px_var(--glow-gold)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span
                className={`mt-0.5 font-mono text-xs font-semibold ${
                  isSelected
                    ? "text-[var(--accent-gold)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                0{idx + 1}
              </span>
              <div className="flex-1">
                <div
                  className={`font-serif text-lg font-semibold leading-snug sm:text-xl ${
                    isSelected
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                  }`}
                >
                  &ldquo;{item.question}&rdquo;
                </div>
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  isSelected
                    ? "border-[var(--accent-gold)] text-[var(--accent-gold)]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {item.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Resonance Panel */}
      <div className="surface-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-6">
        <div className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-[var(--accent-gold-soft)] blur-3xl" />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative flex h-full flex-col justify-between gap-6"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                <Sparkles className="h-3 w-3" />
                Resonansi · {active.tag}
              </span>

              <h3 className="mt-6 font-serif text-3xl italic leading-snug text-[var(--text-primary)] sm:text-4xl">
                &ldquo;{active.question}&rdquo;
              </h3>

              <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                {active.resonance}
              </p>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  Kami percaya bahwa manusia tidak hanya membutuhkan tempat
                  untuk memperoleh pengetahuan, tetapi juga ruang yang aman
                  untuk mengenal dirinya, menemukan arah, dan bertumbuh bersama.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
