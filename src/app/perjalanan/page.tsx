import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { InteractiveSixStages } from "@/components/InteractiveSixStages";
import { AkarNusantaraSvg } from "@/components/graphics/NusantaraIllustrations";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Akar & Perjalanan · Berawal dari Bojonegoro",
  description:
    "Berawal dari Bojonegoro, bertumbuh bersama manusia, bergerak menuju kehidupan yang lebih bermakna.",
  path: "/perjalanan/",
  ogTitle: "Akar & Perjalanan dari Bojonegoro · Teras Makna",
  ogDescription:
    "Kisah asal-usul Teras Makna dari Bojonegoro dan enam tahap perjalanan bertumbuh menuju kehidupan bermakna.",
});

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
        breadcrumbPath="/perjalanan/"
        artwork={
          <AkarNusantaraSvg className="h-auto w-full max-w-[560px]" />
        }
        imageCaption="Berakar di Bojonegoro · Bertumbuh untuk Kehidupan yang Lebih Bermakna"
      />

      {/* 01 · Alternating Editorial Story Chapters */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              01 · Jejak &amp; Akar Gagasan
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Lima Babak Perjalanan Kami
            </h2>
          </Reveal>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {chapters.map((ch, idx) => (
              <Reveal key={ch.phase} delay={0.04 * idx}>
                <article className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                  <div className="lg:col-span-5">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                      {ch.phase}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl leading-snug font-semibold text-[var(--text-primary)] sm:text-3xl">
                      {ch.title}
                    </h3>
                    <p className="mt-3 font-serif text-lg italic leading-snug text-[var(--accent-gold-ink)]">
                      &ldquo;{ch.quote}&rdquo;
                    </p>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
                    <p className="max-w-[65ch] text-base leading-[1.75] text-pretty text-[var(--text-secondary)]">
                      {ch.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Six Stages Interactive Orbital Diagram (open ground before Footer) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
              02 · Tahapan Tumbuh Setiap Orang
            </span>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]">
              Dari Mengenal Diri Menuju{" "}
              <span className="italic text-[var(--accent-gold-ink)]">
                Menghidupi Makna
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <InteractiveSixStages />
          </Reveal>

          {/* Closing Manifesto */}
          <Reveal delay={0.08} className="mt-16 text-center">
            <p className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-balance text-[var(--text-primary)] sm:text-4xl">
              &ldquo;Berakar di Bojonegoro. Bertumbuh bersama manusia. Bergerak
              menuju kehidupan yang lebih bermakna.&rdquo;
            </p>
            <div className="mt-8">
              <Link
                href="/bergabung/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)]"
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
