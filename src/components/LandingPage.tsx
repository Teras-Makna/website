"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
import { Reveal } from "./Reveal";

export function LandingPage() {
  return (
    <div className="relative">
      {/* ============================================================
          HERO SECTION — 3D Torus Knot + Emblem (no duplicate logo text)
         ============================================================ */}
      <section className="bg-cosmic-glow relative flex min-h-0 items-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 lg:min-h-[92svh]">
        <div className="pointer-events-none mx-auto hidden w-full max-w-7xl lg:block lg:absolute lg:inset-0">
          <div className="absolute inset-y-0 right-0 w-[62%] opacity-90">
            <TorusKnotCanvas />
          </div>
        </div>

        {/* Subtle mobile ambient canvas */}
        <div className="pointer-events-none absolute inset-0 opacity-30 lg:hidden">
          <TorusKnotCanvas />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5 surface-glass"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-gold)] motion-safe:animate-pulse" />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                {siteConfig.fullName} · {siteConfig.domain}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="mt-6 font-display text-4xl leading-[1.1] font-semibold tracking-[0.06em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            >
              TERAS <span className="text-gold-gradient">MAKNA</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-4 max-w-[34ch] font-serif text-2xl italic leading-snug text-[var(--accent-gold)] sm:text-3xl"
            >
              &ldquo;{siteConfig.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)]"
            >
              Di sini, kamu tidak harus sudah menjadi seseorang untuk bisa
              bergabung. Kamu boleh datang dengan segala pertanyaan,
              keterbatasan, pengalaman, impian, bahkan ketidakpastian tentang
              masa depanmu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                href="/bergabung"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3.5 text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-opacity hover:opacity-90 sm:w-auto"
              >
                Bergabung Bersama Kami
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/ekosistem"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
              >
                <Compass
                  className="h-4 w-4 text-[var(--accent-gold-ink)]"
                  aria-hidden="true"
                />
                Telusuri Ruang Tumbuh
              </Link>
              <Link
                href="/tentang"
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold-ink)]"
              >
                Tentang Teras Makna
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Official Teras Makna Logo Medallion (preserved exactly as provided) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="flex justify-center md:col-span-5 md:justify-end"
          >
            <div className="surface-card relative overflow-hidden rounded-3xl p-2.5 shadow-[0_0_50px_var(--glow-gold)]">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0c2a42]">
                <img
                  src="/images/logo-teras-makna.jpg"
                  alt="Logo Teras Makna — Ruang Refleksi & Kolaborasi"
                  width={1024}
                  height={571}
                  fetchPriority="high"
                  decoding="async"
                  className="h-auto w-full max-w-[340px] object-contain sm:max-w-[380px] lg:max-w-[420px]"
                />
              </div>
              <div className="px-3 pt-2.5 pb-1 text-center font-sans text-xs font-medium tracking-[0.12em] text-[var(--text-muted)]">
                Berakar di Bojonegoro · Indonesia
              </div>
            </div>
          </motion.div>
        </div>

        <a
          href="#mengapa"
          aria-label="Gulir ke Mengapa Teras Makna Hadir"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-sans text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold-ink)] lg:flex"
        >
          <span>Selami</span>
          <ArrowDown
            className="h-3.5 w-3.5 text-[var(--accent-gold-ink)] motion-safe:animate-bounce"
            aria-hidden="true"
          />
        </a>
      </section>

      {/* ============================================================
          01 · MENGAPA TERAS MAKNA HADIR? — Alternating band (no heavy divider)
         ============================================================ */}
      <section
        id="mengapa"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Titik Mula Pencarian
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold text-[var(--text-primary)] sm:text-4xl lg:text-[2.625rem]">
              Mengapa Teras Makna Hadir?
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Kita hidup di tengah riuh kabar dan tolok ukur keberhasilan, namun
              pertanyaan paling jujur dalam hati justru jarang mendapat beranda
              yang aman untuk diutarakan.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <InteractiveQuestions />
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          02 · APA YANG KAMI PERCAYAI — Clean Editorial Ledger (NO box soup!)
         ============================================================ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  02 · Keyakinan Dasar
                </span>
                <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold text-[var(--text-primary)] sm:text-4xl lg:text-[2.625rem]">
                  Apa yang Kami Percayai
                </h2>
                <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  Lima keyakinan sederhana yang menjaga ruang ini tetap
                  manusiawi, setara, dan berpihak pada proses.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-8">
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {pagesData.home.beliefs.map((b) => (
                  <article
                    key={b.number}
                    className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
                  >
                    <span className="font-mono text-sm font-medium text-[var(--accent-gold-ink)] sm:col-span-2">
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
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-2xl">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                03 · Rumah Tumbuh Bersama, Bukan Sekadar Perkumpulan
              </span>
              <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold text-[var(--text-primary)] sm:text-4xl lg:text-[2.625rem]">
                Enam Ruang Pertumbuhan
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
                Ilmu bersua dengan pengalaman hidup. Nalar jernih bercakap akrab
                dengan olah batin. Ilmu jiwa menyapa kesadaran diri, sementara
                laku rohani berjalan beriringan dengan daya cipta dan bakti
                nyata.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <Link
                href="/ekosistem"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold-soft)]"
              >
                Lihat Peta Makna Selengkapnya
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pagesData.ecosystemSpaces.map((space, idx) => (
              <Reveal key={space.id} delay={0.04 * idx}>
                <Link
                  href={`/ekosistem?space=${space.id}`}
                  className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-[var(--accent-gold-ink)]">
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
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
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
          04 · TEASER PERJALANAN & KOMUNITAS — Zero duplication with /ekosistem & /perjalanan
         ============================================================ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="surface-card overflow-hidden rounded-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative aspect-video border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] lg:col-span-6 lg:aspect-auto lg:min-h-[380px] lg:border-r lg:border-b-0">
                  <img
                    src="/images/bojonegoro-roots.webp"
                    alt="Ilustrasi akar emas dari Bojonegoro tumbuh menjadi pohon kesadaran"
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Terbuka &amp; Setara
                  </span>

                  <h2 className="mt-5 font-serif text-3xl leading-[1.18] font-semibold text-[var(--text-primary)] sm:text-4xl">
                    Setiap Orang Memiliki Tempat di Sini
                  </h2>

                  <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)]">
                    Kamu tak perlu membawa gelar tinggi, menjadi serba ahli,
                    atau punya capaian mentereng untuk dianggap berharga.
                  </p>

                  <blockquote className="mt-5 border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                    &ldquo;{siteConfig.shortQuote}&rdquo;
                  </blockquote>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/komunitas"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-gold)] transition-opacity hover:opacity-90"
                    >
                      Kenali Paguyuban
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/perjalanan"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
                    >
                      6 Tahap &amp; Akar Bojonegoro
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
          05 · VISI & 7 MISI — Sticky Vision + Clean List (NO 7 stacked boxes)
         ============================================================ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  04 · Penunjuk Arah Bersama
                </span>
                <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold text-[var(--text-primary)] sm:text-4xl lg:text-[2.625rem]">
                  Visi &amp; Misi Kami
                </h2>

                <div className="mt-6 border-l-2 border-[var(--accent-gold)] pl-5">
                  <div className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                    Visi Teras Makna
                  </div>
                  <p className="mt-2 font-serif text-xl leading-relaxed text-[var(--text-primary)]">
                    {pagesData.home.vision}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/nilai"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-gold-ink)] hover:underline"
                  >
                    8 Nilai &amp; Prinsip
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/program"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-teal)] hover:underline"
                  >
                    7 Ragam Kegiatan
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {pagesData.home.missions.map((mission, idx) => (
                  <li key={idx} className="flex items-start gap-5 py-5">
                    <span className="mt-0.5 shrink-0 font-mono text-sm font-semibold text-[var(--accent-gold-ink)]">
                      0{idx + 1}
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
          <Reveal delay={0.1} className="mt-20">
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div
                aria-hidden="true"
                className="ambient-gold-orb pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2"
              />
              <div className="relative mx-auto max-w-2xl">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  Mari Bertumbuh Bersama
                </span>
                <h2 className="mt-3 font-serif text-3xl leading-[1.18] font-semibold text-[var(--text-primary)] sm:text-4xl lg:text-[2.625rem]">
                  Beranda Tempat Setiap Langkah Tumbuh Menemukan{" "}
                  <span className="italic text-[var(--accent-gold)]">
                    Maknanya
                  </span>
                </h2>
                <p className="mx-auto mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  Mungkin kamu sudah menemukan sebagian jawaban, atau justru
                  baru mulai mencari. Tidak masalah—setiap perjalanan memiliki
                  titik awal yang berbeda.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/bergabung"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3.5 text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-opacity hover:opacity-90"
                  >
                    Gabung &amp; Klaim @terasmakna.id
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/ekosistem"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/80 px-7 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
                  >
                    Telusuri Peta Jejaring Makna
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
