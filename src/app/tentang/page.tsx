import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TerasArchDivider, TerasEmblem } from "@/components/SacredGeometry";

export const metadata: Metadata = {
  title: "Tentang Teras Makna",
  description:
    "Sebuah gagasan tentang manusia, pertumbuhan, filosofi nama Teras Makna, lima landasan filosofis, tujuh tujuan, dan empat lingkup dampak bagi kehidupan.",
};

export default function TentangPage() {
  const { namePhilosophy, fiveFoundations, sevenPurposes, fourImpacts, commitments } =
    pagesData.about;

  return (
    <div>
      <PageHero
        eyebrow="Tentang Kami"
        title="Sebuah Gagasan tentang Manusia, Pertumbuhan &"
        highlight="Kehidupan yang Bermakna"
        subtitle="Teras Makna lahir dari pemikiran sederhana: manusia membutuhkan lebih dari sekadar ruang untuk bekerja dan mengejar pencapaian—ia juga membutuhkan ruang aman untuk memahami dirinya, menemukan arah, dan bertumbuh bersama."
        breadcrumb="Tentang"
        imageSrc="/images/community-terrace.jpg"
        imageAlt="Ilustrasi ruang perjumpaan Teras Makna"
        imageCaption="Teras Makna Indonesia · Ruang Perjumpaan & Refleksi"
      />

      <TerasArchDivider />

      {/* Mengapa Nama Teras Makna */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              01 · Filosofi Nama
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Mengapa Nama{" "}
              <span className="italic text-[var(--accent-gold)]">
                Teras Makna
              </span>
              ?
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {namePhilosophy.map((item, idx) => (
              <Reveal key={item.word} delay={0.08 * idx}>
                <article className="surface-card h-full rounded-3xl p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                      0{idx + 1} · Esensi Kata
                    </span>
                    <TerasEmblem className="h-8 w-8 text-[var(--accent-gold)] opacity-70" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold tracking-[0.06em]">
                    {item.word}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-[var(--accent-gold)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.14} className="mt-8">
            <div className="surface-card rounded-2xl border-l-2 border-l-[var(--accent-gold)] p-6 sm:p-8">
              <p className="font-serif text-xl italic leading-relaxed text-[var(--text-primary)] sm:text-2xl">
                &ldquo;Kami tidak menganggap diri sebagai tempat yang memiliki
                seluruh jawaban. Kami justru ingin menjadi ruang tempat
                pertanyaan, pengetahuan, pengalaman, dan pencarian dapat
                bertemu.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* 5 Landasan Filosofis */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              02 · Landasan Filosofis
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Lima Gagasan <span className="italic text-[var(--accent-gold)]">Utama</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {fiveFoundations.map((f, idx) => (
              <Reveal key={f.number} delay={0.05 * idx}>
                <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <span className="font-mono text-2xl font-medium text-[var(--accent-gold)]">
                      {f.number}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {f.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {f.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TerasArchDivider />

      {/* 4 Lingkup Dampak (dari DOCX) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-teal)]">
              03 · Perubahan yang Ingin Dihadirkan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Empat Lingkup{" "}
              <span className="italic text-[var(--accent-gold)]">Dampak</span>{" "}
              bagi Kehidupan
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {fourImpacts.map((imp, idx) => (
              <Reveal key={imp.scope} delay={0.07 * idx}>
                <div className="surface-card h-full rounded-2xl p-7">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-teal)]">
                    {imp.scope}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {imp.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {imp.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TerasArchDivider />

      {/* 7 Tujuan & Komitmen */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="surface-card h-full rounded-3xl p-7 sm:p-9">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Tujuan Teras Makna Indonesia
                </span>
                <ul className="mt-6 space-y-3.5">
                  {sevenPurposes.map((p, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent-gold)]">
                        0{i + 1}
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="surface-card h-full rounded-3xl p-7 sm:p-9">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-teal)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Komitmen &amp; Orientasi Kehidupan
                </span>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Spiritualitas bagi Teras Makna bukan alat untuk membandingkan
                  manusia, melainkan ruang refleksi tentang nilai, kesadaran,
                  hubungan dengan Sang Pencipta, dan tanggung jawab terhadap
                  kehidupan.
                </p>
                <ul className="mt-6 space-y-3">
                  {commitments.map((c, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Next page navigation */}
          <Reveal delay={0.12} className="mt-12 flex flex-wrap justify-between gap-4">
            <Link
              href="/perjalanan"
              className="surface-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[var(--accent-gold)]"
            >
              Baca Akar &amp; Perjalanan dari Bojonegoro
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/nilai"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-[#091a2e]"
            >
              Jelajahi Nilai &amp; Prinsip
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
