"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatStepNumber } from "./ui/Primitives";

interface CharacterItem {
  role: string;
  brings: string;
}

/**
 * Fully i18n-wired Character Grid reading from dict.pages.community.characters.
 */
export function InteractiveCharacterGrid() {
  const { dict } = useLocale();
  const community = (
    dict.pages as {
      community?: { characters?: CharacterItem[]; bringsLabel?: string };
    }
  ).community;
  const characters = community?.characters ?? [];
  const bringsLabel = community?.bringsLabel ?? "Yang Mereka Bawa";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {characters.map((item, idx) => (
        <article
          key={idx}
          className="surface-card flex h-full flex-col justify-between rounded-2xl p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                {formatStepNumber(idx)}
              </span>
              <Sparkles
                className="h-3.5 w-3.5 text-[var(--accent-gold-ink)] opacity-75"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">
              {item.role}
            </h3>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
            <div className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
              {bringsLabel}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.brings}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
