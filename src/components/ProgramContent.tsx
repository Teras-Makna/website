"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { InteractiveProgramsFilter } from "@/components/InteractiveProgramsFilter";
import { Reveal } from "@/components/Reveal";

export function ProgramContent() {
  const { dict } = useLocale();
  const p = (
    dict.pages as {
      programPage?: {
        heroEyebrow: string;
        heroTitle: string;
        heroHighlight: string;
        heroSubtitle: string;
        breadcrumb: string;
        sec1Eyebrow: string;
        sec1Title: string;
        calloutBadge: string;
        calloutTitle: string;
        calloutDesc: string;
        calloutPrimaryCta: string;
        calloutSecondaryCta: string;
      };
    }
  ).programPage;

  if (!p) return null;

  return (
    <div>
      <PageHero
        eyebrow={p.heroEyebrow}
        title={p.heroTitle}
        highlight={p.heroHighlight}
        subtitle={p.heroSubtitle}
        breadcrumb={p.breadcrumb}
        breadcrumbPath="/program/"
        variant="editorial"
      />

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {p.sec1Eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              {p.sec1Title}
            </h2>
          </Reveal>

          <InteractiveProgramsFilter />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="ambient-gold-orb pointer-events-none absolute -right-24 -bottom-24 h-72 w-72"
              />

              <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-teal)]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {p.calloutBadge}
                  </span>
                  <h2 className="mt-4 font-serif text-3xl leading-[1.18] font-semibold text-balance text-[var(--text-primary)] sm:text-4xl">
                    {p.calloutTitle}
                  </h2>
                  <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
                    {p.calloutDesc}
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                  <Link
                    href="/bergabung/"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)] sm:w-auto"
                  >
                    {p.calloutPrimaryCta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/komunitas/"
                    className="surface-card-interactive inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border-[var(--border-strong)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
                  >
                    {p.calloutSecondaryCta}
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
