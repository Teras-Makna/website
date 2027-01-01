import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Feather, HeartHandshake, Palette } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { InteractiveSpacesExplorer } from "@/components/InteractiveSpacesExplorer";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Ruang Tumbuh Teras Makna",
  description:
    "Enam ruang pertumbuhan yang saling terhubung, peta jejaring makna 7 sudut pandang, dan rencana wadah digital Teras Makna.",
  alternates: { canonical: "/ekosistem/" },
  openGraph: {
    title: "Ruang Tumbuh & Peta Jejaring Makna · Teras Makna",
    description:
      "Jelajahi 6 ruang tumbuh, peta keterhubungan 7 sudut pandang (termasuk ilmu jiwa, TRE & letting-in), dan wadah digital Ruang Tulis, Ruang Pulih, serta Ruang Karya.",
    url: "/ekosistem/",
  },
};

const productIcons = {
  "ruang-tulis": Feather,
  "ruang-pulih": HeartHandshake,
  "ruang-karya": Palette,
} as const;

export default function EkosistemPage() {
  return (
    <div>
      <PageHero
        eyebrow="Rumah Tumbuh Bersama"
        title="Enam Ruang yang"
        highlight="Saling Terhubung"
        subtitle="Manusia adalah kesatuan yang utuh. Pikiran, perasaan, tubuh, kesadaran, nilai hidup, daya cipta, dan sumbangsih saling memengaruhi — karena itu pertumbuhan tidak dibangun hanya dari satu bidang."
        breadcrumb="Ruang Tumbuh"
        imageSrc="/images/ecosystem-spiral.webp"
        imageAlt="Ilustrasi astrolab geometri sakral ekosistem Teras Makna"
        imageCaption="Satu Rumah Tumbuh · Banyak Pintu Masuk"
      />

      {/* 01 · Interactive 6 Spaces Explorer (Horizontal tabs) */}
      <section
        id="eksplorasi"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Menjelajahi 6 Ruang
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
              Pilih Ruang yang Menyapamu Hari Ini
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Setiap bidang dapat menjadi pintu masuk menuju bidang lainnya.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <InteractiveSpacesExplorer />
          </Reveal>
        </div>
      </section>

      {/* 02 · Unique Home of the 7 Perspectives Nested Knowledge Graph */}
      <section id="graf" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 · Kerangka 7 Sudut Pandang
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
              Peta Jejaring Makna
            </h2>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Ketujuh sudut pandang ini adalah jendela untuk memahami manusia
              dan kehidupan — termasuk{" "}
              <strong>Ilmu Jiwa &amp; Pemulihan</strong> (olah tubuh pelepas
              tegang TRE, merengkuh rasa letting-in, serta sisi gelap &amp; luka
              masa kecil).
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <KnowledgeGraph />
          </Reveal>
        </div>
      </section>

      {/* 03 · Staggered Editorial Rows for Upcoming Digital Platforms */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              03 · Peta Jalan Digital
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
              Wadah Digital yang Sedang Kami Tumbuhkan
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Selain lingkar perjumpaan dan kegiatan komunitas, kami menyiapkan
              tiga ruang digital untuk menemani perjalanan membaca, pulih, dan
              berkarya.
            </p>
          </Reveal>

          <div className="mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {siteConfig.ecosystemComingSoon.map((prod, idx) => {
              const Icon =
                productIcons[prod.id as keyof typeof productIcons] ?? Feather;
              return (
                <Reveal key={prod.id} delay={0.05 * idx}>
                  <article className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center">
                    <div className="flex items-center gap-4 md:col-span-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="inline-block rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-2.5 py-0.5 font-sans text-xs font-semibold text-[var(--accent-gold-ink)]">
                          {prod.status}
                        </span>
                        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-[1.75rem]">
                          {prod.title}
                        </h3>
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <p className="font-serif text-base italic text-[var(--accent-gold)]">
                        {prod.analogy}
                      </p>
                      <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                        {prod.description}
                      </p>
                    </div>

                    <div className="flex md:col-span-3 md:justify-end">
                      <a
                        href={siteConfig.links.telegramCommunity}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold-soft)]"
                      >
                        Ikuti Kabar di Telegram
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
