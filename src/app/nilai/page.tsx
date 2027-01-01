import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TerasArchDivider } from "@/components/SacredGeometry";

export const metadata: Metadata = {
  title: "Nilai & Prinsip",
  description:
    "Delapan prinsip fondasi dan tujuh nilai kebersamaan Teras Makna Indonesia untuk merawat ruang yang aman, kritis, inklusif, dan bermartabat.",
};

export default function NilaiPage() {
  const { eightPrinciples, sevenTogetherness } = pagesData.values;

  return (
    <div>
      <PageHero
        eyebrow="Nilai & Prinsip"
        title="Pertumbuhan yang Sehat Membutuhkan"
        highlight="Fondasi yang Kuat"
        subtitle="Keterbukaan membutuhkan tanggung jawab. Kebebasan membutuhkan etika. Pertumbuhan membutuhkan nilai yang menjadi pegangan bersama agar ruang ini tetap aman dan bermartabat."
        breadcrumb="Nilai & Prinsip"
      />

      <TerasArchDivider />

      {/* 8 Prinsip Fondasi */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              01 · Delapan Prinsip Budaya
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Pegangan{" "}
              <span className="italic text-[var(--accent-gold)]">
                Teras Makna
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eightPrinciples.map((p, idx) => (
              <Reveal key={p.num} delay={0.04 * idx}>
                <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xl font-medium text-[var(--accent-gold)]">
                        {p.num}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-teal)]">
                        {p.en}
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

      <TerasArchDivider />

      {/* 7 Nilai Kebersamaan (dari DOCX) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-teal)]">
              <Sparkles className="h-3.5 w-3.5" />
              02 · Tujuh Nilai Kebersamaan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Etika Perjumpaan{" "}
              <span className="italic text-[var(--accent-gold)]">
                Sehari-hari
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sevenTogetherness.map((val, idx) => (
              <Reveal
                key={val.title}
                delay={0.04 * idx}
                className={idx === 6 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <div className="surface-card h-full rounded-2xl p-6">
                  <span className="font-mono text-xs text-[var(--accent-gold)]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {val.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Manifesto Ruang Aman */}
          <Reveal delay={0.12} className="mt-14">
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div className="mx-auto max-w-3xl">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
                  Sebuah Ruang yang Aman untuk Bertumbuh
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Aman bukan berarti bebas dari perbedaan pendapat atau kritik.
                  Aman berarti setiap orang dapat belajar, bertanya, berekspresi,
                  dan berkembang tanpa direndahkan, dipermalukan, didiskriminasi,
                  atau dieksploitasi. Kami menghargai manusia sekaligus tetap
                  kritis terhadap gagasan.
                </p>

                <p className="mt-7 font-serif text-2xl italic text-[var(--accent-gold)] sm:text-3xl">
                  &ldquo;Berbeda tidak harus bermusuhan. Belajar tidak harus
                  saling merendahkan. Bertumbuh tidak harus saling
                  mengalahkan.&rdquo;
                </p>

                <div className="mt-8">
                  <Link
                    href="/bergabung"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-[#091a2e]"
                  >
                    Ikut Merawat Ruang Ini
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
