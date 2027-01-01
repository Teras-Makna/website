import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InteractiveProgramsFilter } from "@/components/InteractiveProgramsFilter";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Agenda & Kegiatan",
  description:
    "Tujuh ragam kegiatan Teras Makna: belajar bersama, perenungan diri, bengkel karya, kopdar warga, pendampingan, pameran karya, dan aksi sosial gotong royong.",
  path: "/program/",
  ogTitle: "Agenda & Kegiatan · Teras Makna Indonesia",
  ogDescription:
    "Tujuh ragam kegiatan dan kopdar tatap muka lintas bidang di Teras Makna Indonesia.",
});

export default function ProgramPage() {
  return (
    <div>
      <PageHero
        eyebrow="Agenda & Kegiatan"
        title="Menghidupkan Gagasan Melalui"
        highlight="Pengalaman Nyata"
        subtitle="Teras Makna tidak berhenti sebagai kumpulan gagasan. Kami menghadirkan ruang pengalaman tempat setiap orang belajar, mencoba, gagal, berdiskusi, berkarya, dan bertumbuh bersama."
        breadcrumb="Kegiatan"
        breadcrumbPath="/program/"
        variant="editorial"
      />

      {/* Filterable 7 Programs */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Tujuh Ragam Kegiatan
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Jelajahi Kegiatan Kami
            </h2>
          </Reveal>

          <InteractiveProgramsFilter />
        </div>
      </section>

      {/* Bertumbuh Melalui Perjumpaan */}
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
                    Aktif Berjalan · Kopdar &amp; Obrolan Hangat
                  </span>
                  <h2 className="mt-4 font-serif text-3xl leading-[1.18] font-semibold text-balance text-[var(--text-primary)] sm:text-4xl">
                    Bertumbuh Melalui Perjumpaan
                  </h2>
                  <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
                    Pembelajaran tidak hanya terjadi ketika seseorang duduk dan
                    mendengarkan. Ia terjadi ketika seseorang mencoba,
                    berdiskusi, menciptakan sesuatu, dan berjumpa secara setara.
                    Jadwal kopdar terbaru selalu dibagikan di grup Telegram
                    resmi kami.
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                  <Link
                    href="/bergabung/"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)] sm:w-auto"
                  >
                    Lihat Cara Gabung &amp; Info Kopdar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/komunitas/"
                    className="surface-card-interactive inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border-[var(--border-strong)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
                  >
                    Kenali Budaya Paguyuban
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
