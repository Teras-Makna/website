import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { PendopoNusantaraSvg } from "@/components/graphics/NusantaraIllustrations";
import { formatStepNumber } from "@/components/ui/Primitives";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Tentang Teras Makna",
  description:
    "Sebuah gagasan tentang manusia, pertumbuhan, arti di balik nama Teras Makna, lima pijakan utama, tujuh tujuan, dan empat jejak kebaikan bagi kehidupan.",
  path: "/tentang/",
  ogTitle: "Tentang Teras Makna Indonesia",
  ogDescription:
    "Arti nama, lima pijakan utama, tujuh tujuan, dan empat jejak kebaikan Teras Makna Indonesia.",
});

export default function TentangPage() {
  const {
    namePhilosophy,
    fiveFoundations,
    sevenPurposes,
    fourImpacts,
    commitments,
  } = pagesData.about;

  return (
    <div>
      <PageHero
        eyebrow="Tentang Kami"
        title="Sebuah Gagasan tentang Manusia, Pertumbuhan &"
        highlight="Kehidupan yang Bermakna"
        subtitle="Teras Makna lahir dari pemikiran sederhana: manusia membutuhkan lebih dari sekadar ruang untuk bekerja dan mengejar pencapaian — ia juga membutuhkan ruang aman untuk memahami dirinya, menemukan arah, dan bertumbuh bersama."
        breadcrumb="Tentang"
        breadcrumbPath="/tentang/"
        artwork={<PendopoNusantaraSvg className="h-auto w-full max-w-[520px]" />}
        imageCaption="Teras Makna Indonesia · Beranda Singgah & Perenungan"
      />

      {/* 01 · Mengapa Nama Teras Makna */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Arti di Balik Nama
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Mengapa Nama Teras Makna?
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {namePhilosophy.map((item, idx) => (
              <Reveal key={item.word} delay={0.05 * idx}>
                <article className="surface-card h-full rounded-3xl p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.1em] tabular-nums text-[var(--accent-gold-ink)]">
                      {formatStepNumber(idx)} · Makna Kata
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
              &ldquo;Kami tidak menganggap diri sebagai tempat yang memiliki
              seluruh jawaban. Kami justru ingin menjadi ruang tempat pertanyaan,
              pengetahuan, pengalaman, dan pencarian dapat bertemu.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 02 · 5 Landasan Filosofis */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  02 · Pijakan Dasar
                </span>
                <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
                  Lima Pegangan Kami
                </h2>
                <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  Pijakan yang menyatukan cara berpikir, bergaul, dan berkarya
                  di seluruh ruang Teras Makna.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-8">
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {fiveFoundations.map((f) => (
                  <div
                    key={f.number}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <span className="font-sans text-sm font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)] sm:col-span-2">
                      {f.number}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)] sm:col-span-4">
                      {f.title}
                    </h3>
                    <p className="max-w-[56ch] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:col-span-6">
                      {f.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 · 4 Lingkup Dampak */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              03 · Perubahan yang Ingin Dihadirkan
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Empat Jejak Kebaikan bagi Kehidupan
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {fourImpacts.map((imp, idx) => (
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

      {/* 04 · 7 Tujuan vs Komitmen (semantic h2 + open ground before Footer) */}
      <section aria-labelledby="heading-tujuan-komitmen" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              04 · Arah &amp; Komitmen
            </span>
            <h2
              id="heading-tujuan-komitmen"
              className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
            >
              Tujuan &amp; Janji Bersama
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <div className="py-2">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Tujuh Tujuan Teras Makna Indonesia
                </span>
                <ul className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {sevenPurposes.map((p, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 py-4 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-0.5 shrink-0 font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                        {formatStepNumber(i)}
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="surface-card h-full rounded-3xl p-7 sm:p-9">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-teal)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Janji &amp; Arah Hidup
                </span>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  Penghayatan batin bagi Teras Makna bukan alat untuk
                  membandingkan manusia, melainkan ruang perenungan tentang
                  nilai, kesadaran, hubungan dengan Sang Pencipta, dan tanggung
                  jawab terhadap kehidupan.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {commitments.map((c, i) => (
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

          {/* Closing CTA */}
          <Reveal
            delay={0.08}
            className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap gap-4">
              <Link
                href="/perjalanan/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
              >
                Akar &amp; Perjalanan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/nilai/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
              >
                Nilai &amp; Prinsip
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <Link
              href="/bergabung/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
            >
              Mari Bergabung
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
