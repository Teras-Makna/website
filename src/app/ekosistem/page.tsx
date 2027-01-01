import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Feather,
  HeartHandshake,
  Info,
  Palette,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { InteractiveSpacesExplorer } from "@/components/InteractiveSpacesExplorer";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { PapatKiblatSvg } from "@/components/graphics/NusantaraIllustrations";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Ruang Tumbuh Teras Makna",
  description:
    "Enam ruang pertumbuhan yang saling terhubung, peta jejaring makna 7 sudut pandang, dan rencana wadah digital Teras Makna.",
  path: "/ekosistem/",
  ogTitle: "Ruang Tumbuh & Peta Jejaring Makna · Teras Makna",
  ogDescription:
    "Jelajahi 6 ruang tumbuh, peta keterhubungan 7 sudut pandang (termasuk ilmu jiwa, TRE & letting-in), dan wadah digital Ruang Tulis, Ruang Pulih, serta Ruang Karya.",
});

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
        breadcrumbPath="/ekosistem/"
        artwork={<PapatKiblatSvg className="h-auto w-full max-w-[440px]" />}
        imageCaption="Papat Kiblat Lima Pancer · Enam Ruang, Satu Kesadaran"
      />

      {/* 01 · Interactive 6 Spaces Explorer */}
      <section
        id="eksplorasi"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              01 · Menjelajahi 6 Ruang
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Pilih Ruang yang Menyapamu Hari Ini
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Setiap bidang dapat menjadi pintu masuk menuju bidang lainnya.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <InteractiveSpacesExplorer />
          </Reveal>
        </div>
      </section>

      {/* 02 · 7 Perspectives Nested Knowledge Graph */}
      <section id="graf" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 · Kerangka 7 Sudut Pandang
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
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

          <Reveal delay={0.06}>
            <KnowledgeGraph />
          </Reveal>
        </div>
      </section>

      {/* 03 · Upcoming Digital Platforms (open ground before Footer) */}
      <section className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              03 · Peta Jalan Digital
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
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
                <Reveal key={prod.id} delay={0.04 * idx}>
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
                      <p className="font-serif text-base italic text-[var(--accent-gold-ink)]">
                        {prod.analogy}
                      </p>
                      <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                        {prod.description}
                      </p>
                      {prod.id === "ruang-pulih" && (
                        <p className="mt-2.5 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-3 py-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          <Info
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-teal)]"
                            aria-hidden="true"
                          />
                          <span>
                            Catatan: Ruang Pulih adalah teman refleksi dan
                            latihan mandiri, bukan pengganti layanan medis atau
                            terapi profesional.
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="flex md:col-span-3 md:justify-end">
                      <a
                        href={siteConfig.links.telegramCommunity}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="surface-card-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-[var(--border-strong)] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-gold-ink)]"
                      >
                        Ikuti di Telegram
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Internal Navigation Footer (no dead end!) */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-5">
              <Link
                href="/program/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
              >
                Lihat Agenda &amp; Kegiatan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/komunitas/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
              >
                Kenali Paguyuban
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <Link
              href="/bergabung/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
            >
              Mari Bergabung
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
