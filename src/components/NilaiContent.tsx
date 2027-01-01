"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { formatStepNumber } from "@/components/ui/Primitives";
import { Reveal } from "@/components/Reveal";

interface PrincipleItem {
  num: string;
  tag: string;
  idTitle: string;
  desc: string;
}

interface TogethernessItem {
  title: string;
  desc: string;
}

interface NilaiPageDict {
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  breadcrumb: string;
  sec1Eyebrow: string;
  sec1Title: string;
  sec2Eyebrow: string;
  sec2Title: string;
  sec2Subtitle: string;
  safeTitle: string;
  safeDesc: string;
  safeQuote: string;
  safeCta: string;
}

export function NilaiContent() {
  const { dict } = useLocale();
  const pages = dict.pages as {
    nilaiPage?: NilaiPageDict;
    values?: {
      eightPrinciples?: PrincipleItem[];
      sevenTogetherness?: TogethernessItem[];
    };
  };
  const p = pages.nilaiPage;
  const eightPrinciples = pages.values?.eightPrinciples ?? [];
  const sevenTogetherness = pages.values?.sevenTogetherness ?? [];
  if (!p) return null;

  return (
    <div>
      <PageHero
        eyebrow={p.heroEyebrow}
        title={p.heroTitle}
        highlight={p.heroHighlight}
        subtitle={p.heroSubtitle}
        breadcrumb={p.breadcrumb}
        breadcrumbPath="/nilai/"
        variant="centered"
      />

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {p.sec1Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {p.sec1Title}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {eightPrinciples.map((item, idx) => (
              <Reveal key={item.num} delay={0.03 * idx}>
                <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-sans text-sm font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                        {item.num}
                      </span>
                      <span className="font-sans text-xs font-medium text-[var(--accent-teal)]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {item.idTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {p.sec2Eyebrow}
                </span>
                <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
                  {p.sec2Title}
                </h2>
                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  {p.sec2Subtitle}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-7">
              <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {sevenTogetherness.map((val, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-4 py-5"
                  >
                    <span className="shrink-0 font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                      {formatStepNumber(idx)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                        {val.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {val.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="mt-20">
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div className="mx-auto max-w-3xl">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-3xl leading-[1.18] font-semibold text-balance text-[var(--text-primary)] sm:text-4xl">
                  {p.safeTitle}
                </h2>
                <p className="mx-auto mt-4 max-w-[64ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  {p.safeDesc}
                </p>

                <blockquote className="mt-7 font-serif text-2xl italic leading-snug text-[var(--accent-gold-ink)] sm:text-3xl">
                  &ldquo;{p.safeQuote}&rdquo;
                </blockquote>

                <div className="mt-8">
                  <Link
                    href="/bergabung/"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
                  >
                    {p.safeCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
