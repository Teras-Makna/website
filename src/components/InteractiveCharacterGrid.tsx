"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";

export function InteractiveCharacterGrid() {
  const characters = pagesData.community.characters;
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {characters.map((item, idx) => {
        const isActive = idx === activeIdx;
        return (
          <motion.button
            key={item.role}
            type="button"
            onClick={() => setActiveIdx(idx)}
            onMouseEnter={() => setActiveIdx(idx)}
            whileHover={{ y: -3 }}
            className={`group flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
              isActive
                ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] shadow-[0_0_24px_var(--glow-gold)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent-gold)]">
                  0{idx + 1}
                </span>
                <Sparkles
                  className={`h-3.5 w-3.5 transition-opacity ${
                    isActive
                      ? "text-[var(--accent-gold)] opacity-100"
                      : "text-[var(--text-muted)] opacity-40"
                  }`}
                />
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[var(--text-primary)]">
                {item.role}
              </h3>
            </div>

            <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
              <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Yang Mereka Bawa
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.brings}
              </p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
