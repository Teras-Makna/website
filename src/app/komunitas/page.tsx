import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { InteractiveCharacterGrid } from "@/components/InteractiveCharacterGrid";
import { formatStepNumber } from "@/components/ui/Primitives";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Paguyuban Teras Makna",
  description:
    "Tidak harus hebat untuk bisa menjadi bagian dari Teras Makna. Kenali siapa yang tepat berada di sini, pintu masuk, manfaat, dan budaya paguyuban kami.",
  path: "/komunitas/",
  ogTitle: "Paguyuban Teras Makna Indonesia",
  ogDescription:
    "Ruang perjumpaan setara tanpa jarak gelar maupun usia untuk belajar, berbagi, berkarya, dan bertumbuh bersama.",
});

export default function KomunitasPage() {
  const { entryPoints, sixBenefits, culture } = pagesData.community;

  return (
    <div>
      <PageHero
        eyebrow="Paguyuban Teras Makna"
        title="Tidak Harus Hebat untuk"
        highlight="Menjadi Bagian dari Kami"
        subtitle="Pelajar, mahasiswa, pekerja, pelaku usaha, seniman, orang tua, pendidik, maupun kamu yang sedang mencari arah baru — semua memiliki tempat yang setara di sini."
        breadcrumb="Paguyuban"
        breadcrumbPath="/komunitas/"
        variant="editorial"
      />

      {/* 01 · 8 Characters Matrix */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Siapa yang Tepat Berada di Sini?
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Beragam Peran, Satu Meja Setara
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Kamu tidak harus memiliki semua peran ini. Bahkan seseorang yang
              hanya ingin belajar mendengarkan pun tetap memiliki tempat.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <InteractiveCharacterGrid />
          </Reveal>
        </div>
      </section>

      {/* 02 · 5 Entry Points — Balanced 3+2 on lg, clean 2+2+1 full span on sm */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 · Pintu Masuk
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Kamu Boleh Memulai dari Mana Saja
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {entryPoints.map((ep, idx) => (
              <Reveal
                key={ep.title}
                delay={0.03 * idx}
                className={
                  idx < 3
                    ? "lg:col-span-2"
                    : idx === 4
                      ? "sm:col-span-2 lg:col-span-3"
                      : "lg:col-span-3"
                }
              >
                <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                      {formatStepNumber(idx)}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {ep.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {ep.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · 6 Ruang Pengalaman + Budaya Bersama (open ground before Footer) */}
      <section className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              03 · Apa yang Bisa Didapatkan
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Enam Ruang Pengalaman bagi Anggota
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Kami tidak menjanjikan perubahan seketika, namun kami menyediakan
              lingkungan yang mendukung proses bertumbuhmu.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {sixBenefits.map((b, idx) => (
              <Reveal key={b.num} delay={0.03 * idx}>
                <div className="border-t border-[var(--border-strong)] pt-5">
                  <span className="font-sans text-sm font-semibold tabular-nums tracking-[0.08em] text-[var(--accent-gold-ink)]">
                    {b.num}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {b.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal
            delay={0.08}
            className="mt-20 border-t border-[var(--border-subtle)] pt-14"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  Budaya Bersama
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-balance text-[var(--text-primary)]">
                  Tidak Semua Orang Harus Menjadi Pengajar
                </h2>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  Mendengarkan adalah bagian dari belajar. Bertanya adalah
                  bagian dari sumbangsih. Berbagi pengalaman adalah pelita
                  belajar bersama.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/bergabung/"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
                  >
                    Gabung Paguyuban
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/program/"
                    className="surface-card-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-[var(--border-strong)] px-5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)]"
                  >
                    Lihat Kegiatan
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-7">
                {culture.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-4 text-[15px] text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
