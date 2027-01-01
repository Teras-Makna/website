import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { InteractiveCharacterGrid } from "@/components/InteractiveCharacterGrid";
import { Reveal } from "@/components/Reveal";
import { TerasArchDivider } from "@/components/SacredGeometry";

export const metadata: Metadata = {
  title: "Komunitas Teras Makna",
  description:
    "Tidak harus hebat untuk bisa menjadi bagian dari Teras Makna. Kenali siapa yang tepat berada di sini, jalur masuk, manfaat, dan budaya komunitas kami.",
};

export default function KomunitasPage() {
  const { entryPoints, sixBenefits, culture } = pagesData.community;

  return (
    <div>
      <PageHero
        eyebrow="Komunitas Teras Makna"
        title="Tidak Harus Hebat untuk"
        highlight="Menjadi Bagian dari Kami"
        subtitle="Pelajar, mahasiswa, pekerja, profesional, pengusaha, seniman, orang tua, pendidik, maupun kamu yang sedang mencari arah baru—semua memiliki tempat yang setara di sini."
        breadcrumb="Komunitas"
        imageSrc="/images/community-terrace.jpg"
        imageAlt="Lingkar komunitas Teras Makna"
        imageCaption="Mendengarkan juga belajar · Bertanya juga kontribusi"
      />

      <TerasArchDivider />

      {/* 8 Characters Matrix (from DOCX) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              01 · Siapa yang Tepat Berada di Sini?
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Beragam Peran,{" "}
              <span className="italic text-[var(--accent-gold)]">
                Satu Meja Setara
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Kamu tidak harus memiliki semua karakter ini. Bahkan seseorang
              yang hanya ingin belajar mendengarkan pun tetap memiliki tempat.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveCharacterGrid />
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* Kamu Boleh Memulai dari Mana Saja */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-teal)]">
              02 · Pintu Masuk
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Kamu Boleh Memulai{" "}
              <span className="italic text-[var(--accent-gold)]">
                dari Mana Saja
              </span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {entryPoints.map((ep, idx) => (
              <Reveal key={ep.title} delay={0.05 * idx}>
                <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <span className="font-mono text-xs text-[var(--accent-gold)]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[var(--text-primary)]">
                      {ep.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ep.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TerasArchDivider />

      {/* 6 Hal yang Bisa Didapatkan (from DOCX) + Budaya */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              03 · Apa yang Bisa Didapatkan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Enam Ruang{" "}
              <span className="italic text-[var(--accent-gold)]">
                Pengalaman
              </span>{" "}
              bagi Anggota
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Kami tidak menjanjikan perubahan instan, namun kami menyediakan
              lingkungan yang mendukung proses bertumbuhmu.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sixBenefits.map((b, idx) => (
              <Reveal key={b.num} delay={0.05 * idx}>
                <div className="surface-card h-full rounded-2xl p-6">
                  <span className="font-mono text-lg text-[var(--accent-gold)]">
                    {b.num}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold">
                    {b.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {b.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Budaya Komunitas */}
          <Reveal delay={0.12} className="mt-12">
            <div className="surface-card rounded-3xl p-8 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                    Budaya Bersama
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-semibold">
                    Tidak Semua Orang Harus Menjadi Pengajar
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Mendengarkan adalah bagian dari belajar. Bertanya adalah
                    bagian dari kontribusi. Berbagi pengalaman adalah sumber
                    inspirasi.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={siteConfig.links.telegramCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-xs font-semibold text-[#091a2e]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Gabung Grup Telegram
                    </a>
                    <Link
                      href="/program"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      Lihat Program
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <ul className="space-y-3 lg:col-span-7">
                  {culture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-4 py-3 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
