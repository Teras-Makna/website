import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Send, Users } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { InteractiveProgramsFilter } from "@/components/InteractiveProgramsFilter";
import { Reveal } from "@/components/Reveal";
import { TerasArchDivider } from "@/components/SacredGeometry";

export const metadata: Metadata = {
  title: "Program & Kegiatan",
  description:
    "Tujuh pilar program dan kegiatan Teras Makna: pembelajaran, refleksi diri, workshop kreatif, kopdar dialog, mentoring, showcase karya, dan kontribusi sosial.",
};

export default function ProgramPage() {
  return (
    <div>
      <PageHero
        eyebrow="Program & Kegiatan"
        title="Menghidupkan Gagasan Melalui"
        highlight="Pengalaman Nyata"
        subtitle="Teras Makna tidak berhenti sebagai kumpulan gagasan. Kami menghadirkan ruang pengalaman tempat setiap orang belajar, mencoba, gagal, berdiskusi, berkarya, dan bertumbuh bersama."
        breadcrumb="Program"
        imageSrc="/images/ecosystem-spiral.jpg"
        imageAlt="Ilustrasi program dan ruang pertumbuhan Teras Makna"
        imageCaption="7 Pilar Aktivitas · Lintas Disiplin & Lintas Generasi"
      />

      <TerasArchDivider />

      {/* Filterable 7 Programs */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              01 · Tujuh Pilar Kegiatan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Eksplorasi{" "}
              <span className="italic text-[var(--accent-gold)]">
                Program Kami
              </span>
            </h2>
          </Reveal>

          <InteractiveProgramsFilter />
        </div>
      </section>

      <TerasArchDivider />

      {/* Bertumbuh Melalui Perjumpaan */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[var(--accent-gold-soft)] blur-3xl" />

              <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    <Users className="h-3.5 w-3.5" />
                    Aktif Berjalan · Kopdar &amp; Dialog
                  </span>
                  <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
                    Bertumbuh Melalui{" "}
                    <span className="italic text-[var(--accent-gold)]">
                      Perjumpaan
                    </span>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    Pembelajaran tidak hanya terjadi ketika seseorang duduk dan
                    mendengarkan. Ia terjadi ketika seseorang mencoba, berdiskusi,
                    menciptakan sesuatu, dan berjumpa secara setara. Bukan
                    sekadar mengikuti kegiatan, tetapi menjadi bagian dari proses
                    pertumbuhan bersama.
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                  <a
                    href={siteConfig.links.telegramCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold text-[#091a2e] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Info Jadwal di Grup Telegram
                  </a>
                  <Link
                    href="/bergabung"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto"
                  >
                    Daftar Partisipasi &amp; Kolaborasi
                    <ArrowRight className="h-4 w-4" />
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
