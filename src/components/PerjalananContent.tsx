"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { InteractiveSixStages } from "@/components/InteractiveSixStages";
import { AkarNusantaraSvg } from "@/components/graphics/NusantaraIllustrations";
import { Reveal } from "@/components/Reveal";

interface ChapterItem {
  phase: string;
  title: string;
  quote: string;
  body: string;
}

interface PerjalananPageDict {
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  breadcrumb: string;
  imageCaption: string;
  sec1Eyebrow: string;
  sec1Title: string;
  sec2Eyebrow: string;
  sec2TitlePrefix: string;
  sec2TitleHighlight: string;
  closingQuote: string;
  closingCta: string;
}

export function PerjalananContent() {
  const { dict } = useLocale();
  const pages = dict.pages as {
    perjalananPage?: PerjalananPageDict;
    journey?: { chapters?: ChapterItem[] };
  };
  const p = pages.perjalananPage;
  const chapters = pages.journey?.chapters ?? [];
  if (!p) return null;

  return (
    <div>
      <PageHero
        eyebrow={p.heroEyebrow}
        title={p.heroTitle}
        highlight={p.heroHighlight}
        subtitle={p.heroSubtitle}
        breadcrumb={p.breadcrumb}
        breadcrumbPath="/perjalanan/"
        artwork={<AkarNusantaraSvg className="h-auto w-full max-w-[560px]" />}
        imageCaption={p.imageCaption}
      />

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {p.sec1Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {p.sec1Title}
            </h2>
          </Reveal>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {chapters.map((ch, idx) => (
              <Reveal key={ch.phase} delay={0.04 * idx}>
                <article className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                  <div className="lg:col-span-5">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                      {ch.phase}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl leading-snug font-semibold text-[var(--text-primary)] sm:text-3xl">
                      {ch.title}
                    </h3>
                    <p className="mt-3 font-serif text-lg italic leading-snug text-[var(--accent-gold-ink)]">
                      &ldquo;{ch.quote}&rdquo;
                    </p>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
                    <p className="max-w-[65ch] text-base leading-[1.75] text-pretty text-[var(--text-secondary)]">
                      {ch.body}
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
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              {p.sec2Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {p.sec2TitlePrefix}{" "}
              <span className="italic text-[var(--accent-gold-ink)]">
                {p.sec2TitleHighlight}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <InteractiveSixStages />
          </Reveal>

          <Reveal delay={0.08} className="mt-16 text-center">
            <p className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-balance text-[var(--text-primary)] sm:text-4xl">
              &ldquo;{p.closingQuote}&rdquo;
            </p>
            <div className="mt-8">
              <Link
                href="/bergabung/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
              >
                {p.closingCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
