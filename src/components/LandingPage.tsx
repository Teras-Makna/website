import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { pagesData } from "@/config/pages";
import { TorusKnotCanvas } from "./TorusKnotCanvas";
import { InteractiveQuestions } from "./InteractiveQuestions";
import { TerasArchDivider } from "./SacredGeometry";
import { OfficialLogoSvg } from "./OfficialLogoSvg";
import { PendopoNusantaraSvg } from "./graphics/NusantaraIllustrations";
import { formatStepNumber } from "./ui/Primitives";
import { I18nSiteText, I18nUiText } from "./I18nText";
import { Reveal } from "./Reveal";

/**
 * Server-First LandingPage:
 * - Zero SSR `opacity: 0` on Hero (instant LCP paint!)
 * - Single responsive TorusKnotCanvas instance with deltaTime clamping
 * - Masked static official logo SVG (~0 KB inline path data in JS/HTML)
 * - No Bojonegoro caption/label on homepage (national Indonesia focus; origin lives on /perjalanan/)
 */
export function LandingPage() {
  return (
    <div className="relative">
      {/* ============================================================
          HERO SECTION — 3D Torus Knot + Masked Official Logo
         ============================================================ */}
      <section className="bg-cosmic-glow relative flex min-h-0 items-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 lg:min-h-[90svh]">
        {/* Single responsive canvas instance (no double observer / buffer) */}
        <div className="pointer-events-none absolute inset-0 opacity-20 lg:left-[44%] lg:opacity-75">
          <TorusKnotCanvas />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {siteConfig.fullName} · {siteConfig.domain}
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.25rem,5vw,3.85rem)] leading-[1.08] font-semibold tracking-[0.06em] text-balance text-[var(--text-primary)]">
              TERAS <span className="text-gold-gradient">MAKNA</span>
            </h1>

            <p className="mt-4 max-w-[34ch] font-serif text-[clamp(1.45rem,2.6vw,1.95rem)] italic leading-snug text-balance text-[var(--accent-gold-ink)]">
              &ldquo;<I18nSiteText k="tagline" />&rdquo;
            </p>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
              <I18nUiText k="heroLead" />
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/bergabung/"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)] sm:w-auto"
              >
                <I18nUiText k="heroPrimaryCta" />
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/ekosistem/"
                className="surface-card-interactive inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[var(--border-strong)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
              >
                <Compass
                  className="h-4 w-4 text-[var(--accent-gold-ink)]"
                  aria-hidden="true"
                />
                <I18nUiText k="heroSecondaryCta" />
              </Link>
              <Link
                href="/tentang/"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold-ink)]"
              >
                <I18nUiText k="heroTertiaryCta" />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Official Teras Makna Logo — Masked Static SVG with Pure CSS Coin Spin */}
          <div className="flex flex-col items-center justify-center md:col-span-5 md:items-end">
            <div className="relative flex w-full max-w-[290px] flex-col items-center sm:max-w-[350px] lg:max-w-[400px]">
              <div
                aria-hidden="true"
                className="ambient-gold-orb pointer-events-none absolute inset-0 -m-10 rounded-full opacity-75"
              />
              <OfficialLogoSvg className="relative h-auto w-full text-[var(--accent-gold)]" />
            </div>
          </div>
        </div>

        <a
          href="#mengapa"
          aria-label="Gulir ke Mengapa Teras Makna Hadir"
          className="absolute bottom-6 left-1/2 hidden min-h-[44px] -translate-x-1/2 flex-col items-center justify-center gap-1.5 font-sans text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold-ink)] lg:flex"
        >
          <span><I18nUiText k="heroScrollLabel" /></span>
          <ArrowDown
            className="h-3.5 w-3.5 text-[var(--accent-gold-ink)]"
            aria-hidden="true"
          />
        </a>
      </section>

      {/* ============================================================
          01 · MENGAPA TERAS MAKNA HADIR?
         ============================================================ */}
      <section
        id="mengapa"
        aria-labelledby="heading-mengapa"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              <I18nUiText k="homeWhyEyebrow" />
            </span>
            <h2
              id="heading-mengapa"
              className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
            >
              <I18nUiText k="homeWhyTitle" />
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
              <I18nUiText k="homeWhySubtitle" />
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <InteractiveQuestions />
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          02 · APA YANG KAMI PERCAYAI — Clean Editorial Ledger
         ============================================================ */}
      <section aria-labelledby="heading-keyakinan" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  <I18nUiText k="homeBeliefsEyebrow" />
                </span>
                <h2
                  id="heading-keyakinan"
                  className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
                >
                  <I18nUiText k="homeBeliefsTitle" />
                </h2>
                <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
                  <I18nUiText k="homeBeliefsSubtitle" />
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-8">
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {pagesData.home.beliefs.map((b) => (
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          03 · ENAM RUANG PERTUMBUHAN — Deep-linked Gateway to /ekosistem
         ============================================================ */}
      <section
        aria-labelledby="heading-enam-ruang"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-2xl">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                <I18nUiText k="homeSpacesEyebrow" />
              </span>
              <h2
                id="heading-enam-ruang"
                className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
              >
                <I18nUiText k="homeSpacesTitle" />
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
                <I18nUiText k="homeSpacesSubtitle" />
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <Link
                href="/ekosistem/"
                className="surface-card-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full border-[var(--border-strong)] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-gold-ink)]"
              >
                <I18nUiText k="homeSpacesCta" />
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pagesData.ecosystemSpaces.map((space, idx) => (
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
        </div>
      </section>

      {/* ============================================================
          04 · TEASER PERJALANAN & PAGUYUBAN — Nusantara Pendopo SVG
         ============================================================ */}
      <section aria-labelledby="heading-setara" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="surface-card overflow-hidden rounded-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex items-center justify-center border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-6 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
                  <PendopoNusantaraSvg className="h-auto w-full max-w-[520px]" />
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <I18nUiText k="homeOpenBadge" />
                  </span>

                  <h2
                    id="heading-setara"
                    className="mt-5 font-serif text-3xl leading-[1.18] font-semibold text-balance text-[var(--text-primary)] sm:text-4xl"
                  >
                    <I18nUiText k="homeOpenTitle" />
                  </h2>

                  <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
                    <I18nUiText k="homeOpenSubtitle" />
                  </p>

                  <blockquote className="mt-5 border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                    &ldquo;<I18nSiteText k="shortQuote" />&rdquo;
                  </blockquote>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/komunitas/"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-5 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
                    >
                      <I18nUiText k="homeOpenPrimaryCta" />
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/perjalanan/"
                      className="surface-card-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-[var(--border-strong)] px-5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)]"
                    >
                      <I18nUiText k="homeOpenSecondaryCta" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* ============================================================
          05 · VISI & 7 MISI
         ============================================================ */}
      <section aria-labelledby="heading-visi" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  <I18nUiText k="homeVisionEyebrow" />
                </span>
                <h2
                  id="heading-visi"
                  className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
                >
                  <I18nUiText k="homeVisionTitle" />
                </h2>

                <div className="mt-6 border-l-2 border-[var(--accent-gold)] pl-5">
                  <div className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                    <I18nUiText k="homeVisionLabel" />
                  </div>
                  <p className="mt-2 font-serif text-xl leading-relaxed text-[var(--text-primary)]">
                    {pagesData.home.vision}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/nilai/"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-gold-ink)] hover:underline"
                  >
                    8 Nilai &amp; Prinsip
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/program/"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-teal)] hover:underline"
                  >
                    7 Ragam Kegiatan
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {pagesData.home.missions.map((mission, idx) => (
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
            </Reveal>
          </div>

          {/* Closing Unified CTA */}
          <Reveal delay={0.08} className="mt-20">
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div
                aria-hidden="true"
                className="ambient-gold-orb pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2"
              />
              <div className="relative mx-auto max-w-2xl">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  <I18nUiText k="homeClosingEyebrow" />
                </span>
                <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
                  <I18nUiText k="homeClosingTitlePrefix" />
                  <span className="italic text-[var(--accent-gold-ink)]">
                    <I18nUiText k="homeClosingTitleHighlight" />
                  </span>
                </h2>
                <p className="mx-auto mt-4 max-w-[58ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
                  <I18nUiText k="homeClosingSubtitle" />
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/bergabung/"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3 text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
                  >
                    <I18nUiText k="homeClosingPrimaryCta" />
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/ekosistem/"
                    className="surface-card-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-[var(--border-strong)] px-7 py-3 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)]"
                  >
                    <I18nUiText k="homeClosingSecondaryCta" />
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
