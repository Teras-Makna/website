"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatStepNumber } from "./ui/Primitives";
import { Reveal } from "./Reveal";

interface BeliefItem {
  number: string;
  title: string;
  text: string;
}

interface SpaceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  topics: string[];
}

export function I18nBeliefsList() {
  const { dict } = useLocale();
  const home = (dict.pages as { home?: { beliefs?: BeliefItem[] } }).home;
  const beliefs = home?.beliefs ?? [];

  return (
    <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
      {beliefs.map((b) => (
        <article
          key={b.number}
          className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
        >
          <span className="font-sans text-sm font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)] sm:col-span-2">
            {b.number}
          </span>
          <div className="sm:col-span-10">
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              {b.title}
            </h3>
            <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {b.text}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function I18nSpacesGrid() {
  const { dict } = useLocale();
  const spaces =
    (dict.pages as { ecosystemSpaces?: SpaceItem[] }).ecosystemSpaces ?? [];

  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {spaces.map((space, idx) => (
        <Reveal key={space.id} delay={0.03 * idx}>
          <Link
            href={`/ekosistem/?space=${space.id}`}
            className="surface-card-interactive group flex h-full flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-sans text-sm font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                  {space.number}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-gold-ink)]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                {space.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {space.description}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
              {space.topics.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function I18nVisionText() {
  const { dict } = useLocale();
  const home = (dict.pages as { home?: { vision?: string } }).home;
  return <>{home?.vision ?? ""}</>;
}

export function I18nMissionsList() {
  const { dict } = useLocale();
  const home = (dict.pages as { home?: { missions?: string[] } }).home;
  const missions = home?.missions ?? [];

  return (
    <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
      {missions.map((mission, idx) => (
        <li key={idx} className="flex items-start gap-5 py-5">
          <span className="mt-0.5 shrink-0 font-sans text-sm font-semibold tabular-nums text-[var(--accent-gold-ink)]">
            {formatStepNumber(idx)}
          </span>
          <p className="max-w-[65ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {mission}
          </p>
        </li>
      ))}
    </ol>
  );
}
