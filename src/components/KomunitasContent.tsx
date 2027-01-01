"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { InteractiveCharacterGrid } from "@/components/InteractiveCharacterGrid";
import { SacredGeometryBackdrop } from "@/components/SacredGeometry";
import { formatStepNumber } from "@/components/ui/Primitives";
import { Reveal } from "@/components/Reveal";

interface EntryPoint {
  title: string;
  desc: string;
}

interface BenefitItem {
  num: string;
  title: string;
  desc: string;
}

interface CommunityPageDict {
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  breadcrumb: string;
  sec1Eyebrow: string;
  sec1Title: string;
  sec1Subtitle: string;
  sec2Eyebrow: string;
  sec2Title: string;
  sec3Eyebrow: string;
  sec3Title: string;
  sec3Subtitle: string;
  cultureEyebrow: string;
  cultureTitle: string;
  cultureSubtitle: string;
  culturePrimaryCta: string;
  cultureSecondaryCta: string;
  characters: Array<{ role: string; brings: string }>;
  entryPoints: EntryPoint[];
  sixBenefits: BenefitItem[];
  culture: string[];
}

export function KomunitasContent() {
  const { dict } = useLocale();
  const c = (dict.pages as { community?: CommunityPageDict }).community;
  if (!c) return null;

  return (
    <div>
      <section className="bg-cosmic-glow relative overflow-hidden pt-24 pb-12 sm:pt-30 sm:pb-16 lg:pt-34 lg:pb-18">
        <SacredGeometryBackdrop className="absolute -top-24 right-0 h-[500px] w-[500px] opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label={dict.ui.navAriaLabel} className="mb-5">
            <ol className="flex items-center gap-1.5 font-sans text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent-gold-ink)]">
                  {dict.nav["/"] ?? "Beranda"}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-medium text-[var(--accent-gold-ink)]"
              >
                {c.breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {c.heroEyebrow}
              </span>
              <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-[var(--text-primary)]">
                {c.heroTitle}{" "}
                <span className="italic text-[var(--accent-gold-ink)]">
                  {c.heroHighlight}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
              <p className="text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-lg">
                {c.heroSubtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 01 · 8 Characters Matrix */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {c.sec1Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {c.sec1Title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              {c.sec1Subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <InteractiveCharacterGrid />
          </Reveal>
        </div>
      </section>

      {/* 02 · 5 Entry Points */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              {c.sec2Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {c.sec2Title}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {c.entryPoints.map((ep, idx) => (
              <Reveal
                key={idx}
                delay={0.03 * idx}
                className={
                  idx < 3
                    ? "lg:col-span-2"
                    : idx === 4
                      ? "sm:col-span-2 lg:col-span-3"
                      : "lg:col-span-3"
                }
              >
                <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                      {formatStepNumber(idx)}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {ep.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {ep.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · 6 Ruang Pengalaman + Budaya Bersama */}
      <section className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {c.sec3Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {c.sec3Title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              {c.sec3Subtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {c.sixBenefits.map((b, idx) => (
              <Reveal key={b.num} delay={0.03 * idx}>
                <div className="border-t border-[var(--border-strong)] pt-5">
                  <span className="font-sans text-sm font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                    {b.num}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {b.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal
            delay={0.08}
            className="mt-20 border-t border-[var(--border-subtle)] pt-14"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  {c.cultureEyebrow}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-balance text-[var(--text-primary)]">
                  {c.cultureTitle}
                </h2>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {c.cultureSubtitle}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/bergabung/"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
                  >
                    {c.culturePrimaryCta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/program/"
                    className="surface-card-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-[var(--border-strong)] px-5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)]"
                  >
                    {c.cultureSecondaryCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-7">
                {c.culture.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 py-4 text-[15px] text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
