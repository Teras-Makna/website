import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Feather, HeartHandshake, Palette } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { InteractiveSpacesExplorer } from "@/components/InteractiveSpacesExplorer";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { Reveal } from "@/components/Reveal";
import { TerasArchDivider } from "@/components/SacredGeometry";

export const metadata: Metadata = {
  title: "Ekosistem Teras Makna",
  description:
    "Enam ruang pertumbuhan yang saling terhubung, graf jejaring makna 7 perspektif, dan peta jalan platform digital Teras Makna.",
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
        eyebrow="Ekosistem Pertumbuhan"
        title="Enam Ruang yang"
        highlight="Saling Terhubung"
        subtitle="Manusia adalah kesatuan yang utuh. Pikiran, emosi, tubuh, kesadaran, nilai kehidupan, kreativitas, dan kontribusi saling memengaruhi—karena itu pertumbuhan tidak dibangun hanya dari satu bidang."
        breadcrumb="Ekosistem"
        imageSrc="/images/ecosystem-spiral.jpg"
        imageAlt="Ilustrasi astrolab geometri sakral ekosistem Teras Makna"
        imageCaption="Satu Ekosistem · Banyak Pintu Masuk"
      />

      <TerasArchDivider />

      {/* Interactive 6 Spaces Explorer */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              01 · Eksplorasi 6 Ruang
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Pilih Ruang yang{" "}
              <span className="italic text-[var(--accent-gold)]">
                Menyapamu
              </span>{" "}
              Hari Ini
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Setiap bidang dapat menjadi pintu masuk menuju bidang lainnya.
              Klik salah satu ruang di bawah untuk menelusuri topik utamanya.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveSpacesExplorer />
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* 7 Perspectives Nested Knowledge Graph */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-teal)]">
              02 · Kerangka 7 Perspektif
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Graf Jejaring{" "}
              <span className="italic text-[var(--accent-gold)]">Makna</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Ketujuh perspektif ini adalah jendela untuk memahami manusia dan
              kehidupan—bukan persyaratan keahlian. Klik bidang untuk membuka
              cabang sub-simpulnya.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <KnowledgeGraph />
          </Reveal>
        </div>
      </section>

      <TerasArchDivider />

      {/* Coming Soon Digital Ecosystem */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              03 · Peta Jalan Digital
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Platform yang Sedang{" "}
              <span className="italic text-[var(--accent-gold)]">
                Kami Tumbuhkan
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Selain lingkar perjumpaan dan kegiatan komunitas, kami menyiapkan
              tiga ruang digital untuk menemani perjalanan membaca, pulih, dan
              berkarya.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {siteConfig.ecosystemComingSoon.map((prod, idx) => {
              const Icon =
                productIcons[prod.id as keyof typeof productIcons] ?? Feather;
              return (
                <Reveal key={prod.id} delay={0.08 * idx}>
                  <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                          {prod.status}
                        </span>
                      </div>
                      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                        {prod.category}
                      </p>
                      <h3 className="mt-1.5 font-serif text-3xl font-semibold">
                        {prod.title}
                      </h3>
                      <p className="mt-1 text-xs italic text-[var(--accent-gold)]">
                        {prod.analogy}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {prod.description}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                      <Link
                        href="/bergabung"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase hover:underline"
                      >
                        Daftar Akses Awal
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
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
