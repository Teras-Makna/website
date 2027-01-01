"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";

export function InteractiveSixStages() {
  const stages = pagesData.home.sixStages;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex];

  const progressRatio = (activeIndex + 1) / stages.length;

  return (
    <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Interactive Orbital Progress Visual */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative aspect-square w-full max-w-[290px]">
            <svg
              viewBox="0 0 280 280"
              className="h-full w-full overflow-visible"
              role="img"
              aria-label="Diagram 6 tahapan perjalanan pertumbuhan diri Teras Makna"
            >
              {/* Outer guide ring */}
              <circle
                cx="140"
                cy="140"
                r="112"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />
              {/* Animated progress arc */}
              <motion.circle
                cx="140"
                cy="140"
                r="112"
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform="rotate(-90 140 140)"
                strokeDasharray={2 * Math.PI * 112}
                animate={{
                  strokeDashoffset: 2 * Math.PI * 112 * (1 - progressRatio),
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner sacred ring */}
              <circle
                cx="140"
                cy="140"
                r="64"
                fill="var(--accent-gold-soft)"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />

              {/* 6 Interactive Station Dots */}
              {stages.map((stage, idx) => {
                const angle = (-90 + idx * 60) * (Math.PI / 180);
                const x = 140 + Math.cos(angle) * 112;
                const y = 140 + Math.sin(angle) * 112;
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <g
                    key={stage.step}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setActiveIndex(idx)}
                    className="cursor-pointer outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={`Tahap ${stage.step}: ${stage.en}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    {isActive && (
                      <motion.circle
                        r={19}
                        fill="none"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                        animate={{ scale: [0.95, 1.12, 0.95] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                      />
                    )}
                    <circle
                      r={isActive ? 14 : 11}
                      fill={
                        isActive
                          ? "var(--accent-gold)"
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
                      y="3.5"
                      textAnchor="middle"
                      className="select-none font-mono text-[9.5px] font-semibold"
                      fill={
                        isActive
                          ? "#091a2e"
                          : isPassed
                          ? "var(--accent-gold)"
                          : "var(--text-muted)"
                      }
                    >
                      {stage.step}
                    </text>
                  </g>
                );
              })}

              {/* Center readout */}
              <text
                x="140"
                y="134"
                textAnchor="middle"
                className="font-mono text-[10px] uppercase tracking-[0.2em]"
                fill="var(--accent-gold)"
              >
                TAHAP {current.step} / 06
              </text>
              <text
                x="140"
                y="156"
                textAnchor="middle"
                className="font-serif text-[16px] font-semibold"
                fill="var(--text-primary)"
              >
                {current.idTitle}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Stage Content & Controls */}
        <div className="lg:col-span-7">
          {/* Quick stage selector pills */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {stages.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                  idx === activeIndex
                    ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] font-semibold text-[#091a2e]"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {s.step}. {s.idTitle}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                <Sparkles className="h-3.5 w-3.5" />
                {current.en}
              </div>

              <h3 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {current.idTitle}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-primary)]">
                {current.summary}
              </p>

              <p className="mt-3 border-l-2 border-[var(--accent-gold)]/60 pl-4 font-serif text-lg italic text-[var(--text-secondary)]">
                {current.reflection}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next controls */}
          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
            <p className="max-w-sm text-xs text-[var(--text-muted)]">
              Perjalanan ini bukan tangga yang kaku — setiap orang memiliki
              ritme dan jalannya masing-masing.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + stages.length) % stages.length)
                }
                aria-label="Tahap sebelumnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % stages.length)
                }
                aria-label="Tahap berikutnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] transition-colors hover:bg-[var(--accent-gold)] hover:text-[#091a2e]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
