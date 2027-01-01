"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Compass, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

interface ReflectiveQuestion {
  id: string;
  question: string;
  resonance: string;
  tag: string;
}

export function InteractiveQuestions() {
  const { dict } = useLocale();
  const home = (dict.pages as { home?: { reflectiveQuestions?: ReflectiveQuestion[] } }).home;
  const questions = home?.reflectiveQuestions ?? [];
  const [selectedId, setSelectedId] = useState<string>(questions[0]?.id ?? "");

  const active = questions.find((q) => q.id === selectedId) ?? questions[0];
  if (!active) return null;

  return (
    <div>
      {/* Mobile Inline Accordion (< lg): immediate local feedback! */}
      <div className="space-y-3 lg:hidden">
        {questions.map((item, idx) => {
          const isOpen = item.id === selectedId;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? "border-[var(--accent-gold)] bg-[var(--bg-card-hover)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setSelectedId(item.id)}
                className="flex w-full items-start justify-between gap-3 p-4 text-left"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 font-mono text-xs font-semibold text-[var(--accent-gold-ink)]">
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="inline-block font-sans text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                      {item.tag}
                    </span>
                    <div className="mt-1 font-serif text-xl font-semibold leading-snug text-[var(--text-primary)]">
                      &ldquo;{item.question}&rdquo;
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold-ink)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border-subtle)] px-4 pt-3.5 pb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.resonance}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop Split Tabs (lg+) */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-12 lg:items-stretch">
        <div
          role="tablist"
          aria-label="Pertanyaan reflektif Teras Makna"
          className="space-y-2.5 lg:col-span-6"
        >
          {questions.map((item, idx) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`group flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors ${
                  isSelected
                    ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span
                  className={`mt-0.5 font-mono text-xs font-semibold ${
                    isSelected
                      ? "text-[var(--accent-gold-ink)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <div className="flex-1">
                  <div
                    className={`font-serif text-xl font-semibold leading-snug ${
                      isSelected
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                    }`}
                  >
                    &ldquo;{item.question}&rdquo;
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-sans text-xs font-medium ${
                    isSelected
                      ? "border-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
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
        <div
          role="tabpanel"
          aria-live="polite"
          className="surface-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-10 lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="ambient-gold-orb pointer-events-none absolute -right-20 -bottom-20 h-64 w-64"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-full flex-col justify-between gap-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {dict.ui.questionResonancePrefix ?? "Gema Renungan ·"} {active.tag}
                </span>

                <p className="mt-6 text-lg leading-relaxed text-[var(--text-primary)]">
                  {active.resonance}
                </p>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-start gap-3">
                  <Compass
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-ink)]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {dict.ui.questionNote ??
                      "Kami percaya manusia bukan hanya butuh tempat menimba ilmu, melainkan juga beranda yang aman untuk mengenal dirinya sendiri, meraba arah, dan bertumbuh bersama."}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
