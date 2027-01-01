"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Send,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { pagesData } from "@/config/pages";
import { TorusKnotCanvas } from "./TorusKnotCanvas";
import { KnowledgeGraph } from "./KnowledgeGraph";
import { InteractiveQuestions } from "./InteractiveQuestions";
import { InteractiveSixStages } from "./InteractiveSixStages";
import {
  SacredGeometryBackdrop,
  TerasArchDivider,
} from "./SacredGeometry";
import { Reveal } from "./Reveal";

export function LandingPage() {
  return (
    <div className="relative">
      {/* ============================================================
          HERO SECTION — 3D Torus Knot + Identity + 3 Primary CTAs
         ============================================================ */}
      <section className="bg-cosmic-glow relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
        <SacredGeometryBackdrop className="pointer-events-none absolute top-1/2 left-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] sm:h-[860px] sm:w-[860px]" />

        <div className="pointer-events-none absolute inset-0 opacity-50 lg:left-[26%] lg:opacity-90">
          <TorusKnotCanvas />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent-gold)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                {siteConfig.fullName} · {siteConfig.domain}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="mt-6 font-display text-4xl leading-[1.12] font-semibold tracking-[0.06em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            >
              TERAS <span className="text-gold-gradient">MAKNA</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
              className="mt-3 font-serif text-2xl italic text-[var(--accent-gold)] sm:text-3xl"
            >
              &ldquo;{siteConfig.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              Di sini, kamu tidak harus sudah menjadi seseorang untuk bisa
              bergabung. Kamu boleh datang dengan segala pertanyaan,
              keterbatasan, pengalaman, impian, bahkan ketidakpastian tentang
              masa depanmu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/bergabung"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold text-[#091a2e] shadow-[0_0_28px_var(--glow-gold)] transition-all hover:scale-[1.02] hover:opacity-95"
              >
                Bergabung Bersama Kami
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/ekosistem"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md transition-all hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <Compass className="h-4 w-4 text-[var(--accent-gold)]" />
                Jelajahi Ekosistem
              </Link>
              <Link
                href="/tentang"
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
              >
                Tentang Teras Makna
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* Official Logo Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="surface-card relative overflow-hidden rounded-3xl p-3 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b2239]">
                <img
                  src="/images/logo-teras-makna.jpg"
                  alt="Logo Teras Makna — Ruang Refleksi & Kolaborasi"
                  className="h-auto w-full max-w-[340px] object-cover sm:max-w-[380px]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                <span>Berakar di Bojonegoro</span>
                <span className="text-[var(--accent-gold)]">
                  Ekosistem Pertumbuhan
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <a
          href="#mengapa"
          aria-label="Gulir ke Mengapa Teras Makna Hadir"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-gold)] sm:flex"
        >
          <span>Selami</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[var(--accent-gold)]" />
        </a>
      </section>

      <TerasArchDivider />

      {/* ============================================================
          MENGAPA TERAS MAKNA HADIR? — Interactive 5 Questions
         ============================================================ */}
      <section id="mengapa" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              01 · Titik Mula Pencarian
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Mengapa <span className="italic text-[var(--accent-gold)]">Teras Makna</span> Hadir?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Kita hidup di dunia yang penuh informasi dan standar keberhasilan,
              namun banyak pertanyaan paling mendasar jarang mendapat ruang yang
              aman untuk dijawab. Sentuh tiap pertanyaan di bawah ini:
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <InteractiveQuestions />
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* ============================================================
          APA YANG KAMI PERCAYAI — 5 Belief Pillars Bento
         ============================================================ */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              02 · Keyakinan Dasar
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Apa yang Kami <span className="italic text-[var(--accent-gold)]">Percayai</span>?
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
            {pagesData.home.beliefs.map((b, idx) => (
              <Reveal
                key={b.number}
                delay={0.05 * idx}
                className={idx < 3 ? "md:col-span-2" : "md:col-span-3"}
              >
                <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--accent-gold)]">
                      {b.number}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {b.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {b.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TerasArchDivider />

      {/* ============================================================
          ENAM RUANG PERTUMBUHAN — Visual Bento Preview → /ekosistem
         ============================================================ */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                03 · Sebuah Ekosistem, Bukan Sekadar Komunitas
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Enam Ruang <span className="italic text-[var(--accent-gold)]">Pertumbuhan</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Pengetahuan bertemu pengalaman. Sains berdialog dengan filsafat.
                Psikologi bertemu kesadaran diri. Spiritualitas berdampingan
                dengan kreativitas dan kontribusi nyata.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 lg:flex lg:justify-end">
              <Link
                href="/ekosistem"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase transition-all hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold-soft)]"
              >
                Eksplorasi Detail Ekosistem
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pagesData.ecosystemSpaces.map((space, idx) => (
              <Reveal key={space.id} delay={0.05 * idx}>
                <Link
                  href="/ekosistem"
                  className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xl font-medium text-[var(--accent-gold)]">
                        {space.number}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-gold)]" />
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
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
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

      <TerasArchDivider />

      {/* ============================================================
          6 TAHAPAN PERJALANAN — Interactive Orbital Stepper
         ============================================================ */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              04 · Peta Pertumbuhan Diri
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Dari Mengenal Diri Menuju{" "}
              <span className="italic text-[var(--accent-gold)]">
                Menghidupi Makna
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveSixStages />
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* ============================================================
          PETA JEJARING MAKNA — 2-Level Nested Knowledge Graph
         ============================================================ */}
      <section id="jejaring" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              05 · Tujuh Perspektif Memahami Kehidupan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Graf Jejaring{" "}
              <span className="italic text-[var(--accent-gold)]">Makna</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Ketujuh bidang ini adalah jendela memahami kehidupan—bukan syarat
              keahlian. Klik bidang mana pun untuk membuka cabang sub-simpul di
              dalamnya (termasuk Psikologi &amp; Penyembuhan: TRE, Letting-In,
              Shadow &amp; Inner Child).
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <KnowledgeGraph />
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* ============================================================
          SETIAP ORANG MEMILIKI TEMPAT — Editorial Artwork Banner
         ============================================================ */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="surface-card overflow-hidden rounded-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative min-h-[260px] lg:col-span-6">
                  <img
                    src="/images/community-terrace.jpg"
                    alt="Lingkar dialog setara lintas generasi di Teras Makna"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091a2e]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#091a2e]/60" />
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    <Sparkles className="h-3 w-3" />
                    Inklusif &amp; Setara
                  </span>

                  <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl">
                    Setiap Orang Memiliki{" "}
                    <span className="italic text-[var(--accent-gold)]">
                      Tempat di Sini
                    </span>
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    Kamu tidak harus memiliki gelar akademis, menjadi ahli, atau
                    memiliki prestasi luar biasa untuk dianggap berharga. Kami
                    membangun lingkungan yang membuat seseorang merasa diterima
                    sehingga berani belajar dan bertumbuh.
                  </p>

                  <blockquote className="mt-5 border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-lg italic text-[var(--text-primary)]">
                    &ldquo;{siteConfig.shortQuote}&rdquo;
                  </blockquote>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/komunitas"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-semibold text-[#091a2e] transition-opacity hover:opacity-90"
                    >
                      Kenali Komunitas Kami
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/perjalanan"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      Akar dari Bojonegoro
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
          VISI & 7 MISI + CLOSING CTA
         ============================================================ */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                06 · Kompas Bersama
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
                Visi &amp; <span className="italic text-[var(--accent-gold)]">Misi</span> Kami
              </h2>

              <div className="surface-card mt-6 rounded-2xl border-l-2 border-l-[var(--accent-gold)] p-6 sm:p-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  Visi Teras Makna
                </div>
                <p className="mt-3 font-serif text-xl leading-relaxed text-[var(--text-primary)]">
                  {pagesData.home.vision}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/nilai"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase hover:underline"
                >
                  Baca 8 Nilai &amp; Prinsip
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[var(--border-strong)]">·</span>
                <Link
                  href="/program"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-teal)] uppercase hover:underline"
                >
                  Lihat 7 Program
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-3 lg:col-span-7">
              {pagesData.home.missions.map((mission, idx) => (
                <div
                  key={idx}
                  className="surface-card flex items-start gap-4 rounded-2xl p-4 sm:p-5"
                >
                  <span className="mt-0.5 font-mono text-sm font-semibold text-[var(--accent-gold)]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {mission}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Closing CTA Banner */}
          <Reveal delay={0.12} className="mt-16">
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--glow-gold),transparent_65%)]" />
              <div className="relative mx-auto max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  Mari Bertumbuh Bersama
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
                  Ruang Tempat Setiap Pertumbuhan Berpeluang Menjadi{" "}
                  <span className="italic text-[var(--accent-gold)]">
                    Bermakna
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Mungkin kamu sudah menemukan sebagian jawaban, atau justru
                  baru mulai mencari. Tidak masalah—setiap perjalanan memiliki
                  titik awal yang berbeda.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={siteConfig.links.telegramCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 py-3.5 text-sm font-semibold text-[#091a2e] shadow-[0_0_28px_var(--glow-gold)] transition-all hover:opacity-95"
                  >
                    <Send className="h-4 w-4" />
                    Gabung Grup Telegram
                  </a>
                  <Link
                    href="/bergabung"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/80 px-7 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    Lihat Manfaat &amp; Email @terasmakna.id
                    <ArrowUpRight className="h-4 w-4" />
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
