"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { PendopoNusantaraSvg } from "@/components/graphics/NusantaraIllustrations";
import { formatStepNumber } from "@/components/ui/Primitives";
import { Reveal } from "@/components/Reveal";

interface TentangPageDict {
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  breadcrumb: string;
  imageCaption: string;
  sec1Eyebrow: string;
  sec1Title: string;
  wordLabel: string;
  nameQuote: string;
  sec2Eyebrow: string;
  sec2Title: string;
  sec2Subtitle: string;
  sec3Eyebrow: string;
  sec3Title: string;
  sec4Eyebrow: string;
  sec4Title: string;
  purposesBadge: string;
  commitmentsBadge: string;
  commitmentsIntro: string;
  linkJourney: string;
  linkValues: string;
  ctaJoin: string;
}

export function TentangContent() {
  const { dict } = useLocale();
  const pages = dict.pages as {
    tentangPage?: TentangPageDict;
    about?: {
      namePhilosophy?: Array<{ word: string; subtitle: string; description: string }>;
      fiveFoundations?: Array<{ number: string; title: string; desc: string }>;
      fourImpacts?: Array<{ scope: string; title: string; desc: string }>;
      sevenPurposes?: string[];
      commitments?: string[];
    };
  };
  const p = pages.tentangPage;
  const about = pages.about;
  if (!p || !about) return null;

  return (
    <div>
      <PageHero
        eyebrow={p.heroEyebrow}
        title={p.heroTitle}
        highlight={p.heroHighlight}
        subtitle={p.heroSubtitle}
        breadcrumb={p.breadcrumb}
        breadcrumbPath="/tentang/"
        artwork={<PendopoNusantaraSvg className="h-auto w-full max-w-[520px]" />}
        imageCaption={p.imageCaption}
      />

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {p.sec1Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {p.sec1Title}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(about.namePhilosophy ?? []).map((item, idx) => (
              <Reveal key={item.word} delay={0.05 * idx}>
                <article className="surface-card h-full rounded-3xl p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.1em] tabular-nums text-[var(--accent-gold-ink)]">
                      {formatStepNumber(idx)} · {p.wordLabel}
                    </span>
                    <img
                      src="/icon-192.png"
                      alt="Logo Teras Makna"
                      width={36}
                      height={36}
                      className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[var(--border-strong)]"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                    {item.word}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-[var(--accent-gold-ink)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08} className="mt-10">
            <blockquote className="border-l-2 border-[var(--accent-gold)] pl-6 font-serif text-xl italic leading-relaxed text-[var(--text-primary)] sm:text-2xl">
              &ldquo;{p.nameQuote}&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  {p.sec2Eyebrow}
                </span>
                <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
                  {p.sec2Title}
                </h2>
                <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  {p.sec2Subtitle}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-8">
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {(about.fiveFoundations ?? []).map((f) => (
                  <div
                    key={f.number}
                    className="flex items-baseline gap-5 py-6"
                  >
                    <span className="shrink-0 font-sans text-sm font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                      {f.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                        {f.title}
                      </h3>
                      <p className="mt-1.5 max-w-[58ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              {p.sec3Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {p.sec3Title}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(about.fourImpacts ?? []).map((imp, idx) => (
              <Reveal key={imp.scope} delay={0.04 * idx}>
                <div className="surface-card h-full rounded-2xl p-7">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-teal)]">
                    {imp.scope}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {imp.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {imp.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="heading-tujuan-komitmen" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {p.sec4Eyebrow}
            </span>
            <h2
              id="heading-tujuan-komitmen"
              className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
            >
              {p.sec4Title}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <div className="py-2">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {p.purposesBadge}
                </span>
                <ul className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {(about.sevenPurposes ?? []).map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 py-4 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-0.5 shrink-0 font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                        {formatStepNumber(i)}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="surface-card h-full rounded-3xl p-7 sm:p-9">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-teal)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {p.commitmentsBadge}
                </span>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {p.commitmentsIntro}
                </p>
                <ul className="mt-6 space-y-3.5">
                  {(about.commitments ?? []).map((c, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={0.08}
            className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap gap-4">
              <Link
                href="/perjalanan/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
              >
                {p.linkJourney}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/nilai/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
              >
                {p.linkValues}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <Link
              href="/bergabung/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
            >
              {p.ctaJoin}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
