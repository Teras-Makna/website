import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Nilai & Prinsip",
  description:
    "Delapan prinsip fondasi dan tujuh nilai kebersamaan Teras Makna Indonesia untuk merawat ruang yang aman, jernih, terbuka, dan bermartabat.",
  alternates: { canonical: "/nilai/" },
  openGraph: {
    title: "Nilai & Prinsip · Teras Makna Indonesia",
    description:
      "Pegangan budaya dan etika perjumpaan Teras Makna untuk merawat ruang belajar yang aman dan setara.",
    url: "/nilai/",
  },
};

export default function NilaiPage() {
  const { eightPrinciples, sevenTogetherness } = pagesData.values;

  return (
    <div>
      <PageHero
        eyebrow="Nilai & Prinsip"
        title="Pertumbuhan yang Sehat Membutuhkan"
        highlight="Fondasi yang Kuat"
        subtitle="Keterbukaan membutuhkan tanggung jawab. Kebebasan membutuhkan adab. Pertumbuhan membutuhkan nilai yang menjadi pegangan bersama agar ruang ini tetap aman dan bermartabat."
        breadcrumb="Nilai & Prinsip"
        variant="centered"
      />

      {/* 01 · 8 Prinsip Budaya — Clean 2x4 on xl, 2x2 on sm/lg (NO label collision at 1024px!) */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Delapan Prinsip Budaya
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
              Pegangan Teras Makna
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {eightPrinciples.map((p, idx) => (
              <Reveal key={p.num} delay={0.04 * idx}>
                <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-[var(--accent-gold-ink)]">
                        {p.num}
                      </span>
                      <span className="font-sans text-xs font-medium text-[var(--accent-teal)]">
                        {p.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {p.idTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {p.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · 7 Nilai Kebersamaan — Sticky Split Typographic List (NO fake col-span-2 hack!) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  02 · Tujuh Nilai Kebersamaan
                </span>
                <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
                  Etika Perjumpaan Sehari-hari
                </h2>
                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  Pegangan praktis saat kita berdiskusi, berbeda pendapat, dan
                  saling belajar tanpa merendahkan satu sama lain.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {sevenTogetherness.map((val, idx) => (
                  <li
                    key={val.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[var(--accent-gold-ink)] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)] sm:col-span-4">
                      {val.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] sm:col-span-7">
                      {val.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Manifesto Ruang Aman */}
          <Reveal delay={0.1} className="mt-20">
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div className="mx-auto max-w-3xl">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-3xl leading-[1.18] font-semibold sm:text-4xl">
                  Sebuah Ruang yang Aman untuk Bertumbuh
                </h2>
                <p className="mx-auto mt-4 max-w-[64ch] text-base leading-relaxed text-[var(--text-secondary)]">
                  Aman bukan berarti bebas dari perbedaan pendapat atau kritik.
                  Aman berarti setiap orang dapat belajar, bertanya,
                  menyatakan diri, dan bertumbuh tanpa direndahkan, dipermalukan,
                  dibeda-bedakan, atau dimanfaatkan sepihak. Kami menghormati
                  manusianya sekaligus tetap jernih menguji gagasannya.
                </p>

                <blockquote className="mt-7 font-serif text-2xl italic leading-snug text-[var(--accent-gold)] sm:text-3xl">
                  &ldquo;Berbeda tidak harus bermusuhan. Belajar tidak harus
                  saling merendahkan. Bertumbuh tidak harus saling
                  mengalahkan.&rdquo;
                </blockquote>

                <div className="mt-8">
                  <Link
                    href="/bergabung"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-opacity hover:opacity-90"
                  >
                    Ikut Merawat Ruang Ini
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
