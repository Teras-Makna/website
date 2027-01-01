"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

interface StageItem {
  step: string;
  idTitle: string;
  subtitle: string;
  summary: string;
  reflection: string;
}

export function InteractiveSixStages() {
  const { dict } = useLocale();
  const stages =
    (dict.pages as { home?: { sixStages?: StageItem[] } }).home?.sixStages ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex] ?? stages[0];
  if (!current) return null;

  const progressRatio = (activeIndex + 1) / stages.length;

  return (
    <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Interactive Orbital Progress Visual */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div
            className="relative aspect-square w-full max-w-[300px]"
            role="region"
            aria-label="Lingkaran 6 tahap perjalanan bertumbuh Teras Makna"
          >
            <svg viewBox="0 0 300 300" className="h-full w-full">
              {/* Outer guide ring */}
              <circle
                cx="150"
                cy="150"
                r="120"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />
              {/* Animated progress arc */}
              <motion.circle
                cx="150"
                cy="150"
                r="120"
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform="rotate(-90 150 150)"
                strokeDasharray={2 * Math.PI * 120}
                animate={{
                  strokeDashoffset: 2 * Math.PI * 120 * (1 - progressRatio),
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner sacred ring — enlarged for clean multi-line wrapping */}
              <circle
                cx="150"
                cy="150"
                r="76"
                fill="var(--accent-gold-soft)"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />

              {/* 6 Interactive Station Dots */}
              {stages.map((stage, idx) => {
                const angle = (-90 + idx * 60) * (Math.PI / 180);
                const x = 150 + Math.cos(angle) * 120;
                const y = 150 + Math.sin(angle) * 120;
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <g
                    key={stage.step}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setActiveIndex(idx)}
                    className="cursor-pointer focus-visible:outline-none [&:focus-visible_.focus-ring]:opacity-100"
                    role="button"
                    tabIndex={0}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Tahap ${stage.step}: ${stage.idTitle}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    <circle
                      r={20}
                      fill="none"
                      stroke="var(--accent-gold)"
                      strokeWidth="2"
                      className="focus-ring opacity-0 transition-opacity"
                    />
                    {isActive && (
                      <circle
                        r={18}
                        fill="none"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                    )}
                    <circle
                      r={isActive ? 14 : 12}
                      fill={
                        isActive
                          ? "var(--brand-gold-btn)"
                          : isPassed
                          ? "var(--bg-elevated)"
                          : "var(--bg-secondary)"
                      }
                      stroke={
                        isPassed
                          ? "var(--accent-gold)"
                          : "var(--border-subtle)"
                      }
                      strokeWidth={isActive ? 2 : 1.3}
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      className="select-none font-sans text-[11px] font-semibold tabular-nums"
                      fill={
                        isActive
                          ? "var(--text-on-gold)"
                          : isPassed
                          ? "var(--accent-gold-ink)"
                          : "var(--text-muted)"
                      }
                    >
                      {stage.step}
                    </text>
                  </g>
                );
              })}

              {/* Center readout using pure SVG text (iOS Safari safe, zero foreignObject!) */}
              <text
                x="150"
                y="138"
                textAnchor="middle"
                className="select-none font-sans text-[11px] font-semibold uppercase tracking-[0.14em]"
                fill="var(--accent-gold-ink)"
              >
                {dict.ui.stageLabel ?? "Tahap"} {current.step} / 06
              </text>
              <text
                x="150"
                y="162"
                textAnchor="middle"
                className="select-none font-serif text-[19px] font-semibold"
                fill="var(--text-primary)"
              >
                {current.idTitle}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Stage Content & Controls */}
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap gap-1.5">
            {stages.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                aria-current={idx === activeIndex ? "step" : undefined}
                aria-pressed={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-3.5 py-2 font-sans text-xs transition-colors ${
                  idx === activeIndex
                    ? "border-[var(--accent-gold)] bg-[var(--brand-gold-btn)] font-semibold text-[var(--text-on-gold)]"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {s.step}. {s.idTitle}
              </button>
            ))}
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {dict.ui.stepLabel ?? "Langkah"} {current.step} · {current.subtitle}
                </div>

                <h3 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                  {current.idTitle}
                </h3>

                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-primary)]">
                  {current.summary}
                </p>

                <p className="mt-3 max-w-[60ch] border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-lg italic leading-relaxed text-[var(--text-secondary)]">
                  {current.reflection}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next controls — clean stacking on 320px */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-muted)]">
              {dict.ui.stageNote ??
                "Perjalanan ini bukan tangga yang kaku — setiap orang memiliki ritme dan jalannya masing-masing."}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + stages.length) % stages.length
                  )
                }
                aria-label={dict.ui.stagePrevAria ?? "Tahap sebelumnya"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % stages.length)
                }
                aria-label={dict.ui.stageNextAria ?? "Tahap berikutnya"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--brand-gold-btn)] bg-[var(--brand-gold-btn)] text-[var(--text-on-gold)] transition-opacity hover:opacity-90"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
