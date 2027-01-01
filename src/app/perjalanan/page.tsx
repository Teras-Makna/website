import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { InteractiveSixStages } from "@/components/InteractiveSixStages";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Akar & Perjalanan · Berawal dari Bojonegoro",
  description:
    "Berawal dari Bojonegoro, bertumbuh bersama manusia, bergerak menuju kehidupan yang lebih bermakna.",
  alternates: { canonical: "/perjalanan/" },
  openGraph: {
    title: "Akar & Perjalanan dari Bojonegoro · Teras Makna",
    description:
      "Kisah asal-usul Teras Makna dari Bojonegoro dan enam tahap perjalanan bertumbuh menuju kehidupan bermakna.",
    url: "/perjalanan/",
  },
};

export default function PerjalananPage() {
  const { chapters } = pagesData.journey;

  return (
    <div>
      <PageHero
        eyebrow="Akar & Perjalanan"
        title="Berawal dari Bojonegoro,"
        highlight="Bertumbuh untuk Kehidupan yang Lebih Bermakna"
        subtitle="Setiap perjalanan besar selalu memiliki titik awal. Bojonegoro adalah akar tempat kegelisahan dan harapan ini tumbuh — untuk menjangkau lebih banyak manusia menembus batas wilayah."
        breadcrumb="Perjalanan"
        variant="centered"
      />

      {/* Full-width Artwork Interlude for bojonegoro-roots.webp (gives fine details room to breathe!) */}
      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <figure className="surface-card overflow-hidden rounded-3xl p-2 shadow-xl">
              <div className="aspect-video overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src="/images/bojonegoro-roots.webp"
                  alt="Ilustrasi akar emas dari Bojonegoro tumbuh melewati lengkung pendopo menjadi Pohon Kesadaran"
                  width={1344}
                  height={756}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-center font-sans text-xs text-[var(--text-muted)]">
                Berakar di Bojonegoro · Bertumbuh untuk Kehidupan yang Lebih
                Bermakna
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 01 · Alternating Editorial Story Chapters (optimal 60-68ch measure, NO stacked cards!) */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              01 · Jejak &amp; Akar Gagasan
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
              Lima Babak Perjalanan Kami
            </h2>
          </Reveal>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {chapters.map((ch, idx) => (
              <Reveal key={ch.phase} delay={0.05 * idx}>
                <article className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                  <div className="lg:col-span-5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                      {ch.phase}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl leading-snug font-semibold text-[var(--text-primary)] sm:text-3xl">
                      {ch.title}
                    </h3>
                    <p className="mt-3 font-serif text-lg italic leading-snug text-[var(--accent-gold)]">
                      &ldquo;{ch.quote}&rdquo;
                    </p>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
                    <p className="max-w-[65ch] text-base leading-[1.75] text-[var(--text-secondary)]">
                      {ch.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Unique Home of the 6 Stages Interactive Orbital Diagram */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 · Tahapan Tumbuh Setiap Orang
            </span>
            <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-semibold sm:text-4xl lg:text-[2.625rem]">
              Dari Mengenal Diri Menuju{" "}
              <span className="italic text-[var(--accent-gold)]">
                Menghidupi Makna
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <InteractiveSixStages />
          </Reveal>

          {/* Closing Manifesto */}
          <Reveal delay={0.1} className="mt-16 text-center">
            <p className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-[var(--text-primary)] sm:text-4xl">
              &ldquo;Berakar di Bojonegoro. Bertumbuh bersama manusia. Bergerak
              menuju kehidupan yang lebih bermakna.&rdquo;
            </p>
            <div className="mt-8">
              <Link
                href="/bergabung"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3.5 text-sm font-semibold text-[var(--text-on-gold)] transition-opacity hover:opacity-90"
              >
                Jadilah Bagian dari Perjalanan Ini
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
