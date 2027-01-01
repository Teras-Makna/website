"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Instagram,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { SacredGeometryBackdrop } from "@/components/SacredGeometry";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

interface BergabungPageDict {
  breadcrumb: string;
  heroBadge: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  ctaTelegram: string;
  ctaInstagram: string;
  step1: string;
  step2: string;
  step3Prefix: string;
  step3Suffix: string;
  qrAriaLabel: string;
  qrAlt: string;
  qrCaption: string;
  emailMechanism: string;
  beforeEyebrow: string;
  beforeTitle: string;
  findTitle: string;
  hopeTitle: string;
  closingQuote: string;
}

export function BergabungContent() {
  const { dict } = useLocale();
  const pages = dict.pages as {
    bergabungPage?: BergabungPageDict;
    join?: { whatYouFind?: string[]; whatWeHope?: string };
  };
  const p = pages.bergabungPage;
  const whatYouFind = pages.join?.whatYouFind ?? [];
  const whatWeHope = pages.join?.whatWeHope ?? "";
  if (!p) return null;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.nav["/"] ?? "Beranda", path: "/" },
    { name: p.breadcrumb, path: "/bergabung/" },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-cosmic-glow relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
        <SacredGeometryBackdrop className="absolute -top-24 right-0 h-[480px] w-[480px] opacity-[0.06]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label={dict.ui.breadcrumbAria ?? "Jejak halaman"}
            className="mb-5"
          >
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
                {p.breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                <Send className="h-3 w-3" aria-hidden="true" />
                {p.heroBadge}
              </span>

              <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-[var(--text-primary)]">
                {p.heroTitle}{" "}
                <span className="italic text-[var(--accent-gold-ink)]">
                  {p.heroHighlight}
                </span>
              </h1>

              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
                {p.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={siteConfig.links.telegramCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3 text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)] sm:w-auto"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {p.ctaTelegram}
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-[var(--border-strong)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
                >
                  <Instagram
                    className="h-4 w-4 text-[var(--accent-gold-ink)]"
                    aria-hidden="true"
                  />
                  {p.ctaInstagram}
                </a>
              </div>

              <ol className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-secondary)] sm:grid-cols-3">
                <li className="flex items-start gap-2.5">
                  <span className="font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                    01
                  </span>
                  <span>{p.step1}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                    02
                  </span>
                  <span>{p.step2}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                    03
                  </span>
                  <span>
                    {p.step3Prefix}{" "}
                    <strong className="font-medium text-[var(--text-primary)]">
                      @terasmakna.id
                    </strong>{" "}
                    {p.step3Suffix}
                  </span>
                </li>
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-card flex flex-col items-center rounded-3xl border-[var(--border-strong)] p-6 text-center sm:p-8">
                <a
                  href={siteConfig.links.telegramCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={p.qrAriaLabel}
                  className="block rounded-2xl bg-white p-3 shadow-md ring-1 ring-[var(--border-subtle)] transition-transform hover:scale-[1.02]"
                >
                  <img
                    src="/images/telegram-qr.webp"
                    alt={p.qrAlt}
                    width={606}
                    height={606}
                    decoding="async"
                    className="h-44 w-44 object-contain sm:h-48 sm:w-48"
                  />
                </a>
                <div className="mt-4 font-sans text-sm font-semibold tracking-[0.04em] text-[var(--accent-gold-ink)]">
                  t.me/terasmakna
                </div>
                <p className="mt-1.5 max-w-[34ch] text-xs leading-relaxed text-[var(--text-muted)]">
                  {p.qrCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {dict.site.memberEmailBenefit.badge}
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-balance text-[var(--text-primary)]">
                  {dict.site.memberEmailBenefit.title}
                </h2>
                <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {dict.site.memberEmailBenefit.description}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  {p.emailMechanism}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-2.5 font-sans text-xs font-semibold break-all text-[var(--accent-gold-ink)] sm:px-4 sm:text-sm">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.site.memberEmailBenefit.example}</span>
                </div>
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="surface-card-interactive inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
                >
                  <Mail
                    className="h-4 w-4 text-[var(--accent-gold-ink)]"
                    aria-hidden="true"
                  />
                  {siteConfig.links.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="heading-harapan" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              {p.beforeEyebrow}
            </span>
            <h2
              id="heading-harapan"
              className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
            >
              {p.beforeTitle}
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="grid grid-cols-1 gap-10 border-y border-[var(--border-subtle)] py-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[var(--border-subtle)]">
              <div className="md:pr-10">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  {p.findTitle}
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {whatYouFind.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:pl-10">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                  {p.hopeTitle}
                </h3>
                <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {whatWeHope}
                </p>
                <blockquote className="mt-6 border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                  &ldquo;{p.closingQuote}&rdquo;
                </blockquote>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
