import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { InteractiveSixStages } from "@/components/InteractiveSixStages";
import { Reveal } from "@/components/Reveal";
import { TerasArchDivider } from "@/components/SacredGeometry";

export const metadata: Metadata = {
  title: "Akar & Perjalanan · Berawal dari Bojonegoro",
  description:
    "Berawal dari Bojonegoro, bertumbuh bersama manusia, bergerak menuju kehidupan yang lebih bermakna.",
};

export default function PerjalananPage() {
  const { chapters } = pagesData.journey;

  return (
    <div>
      <PageHero
        eyebrow="Akar & Perjalanan"
        title="Berawal dari Bojonegoro,"
        highlight="Bertumbuh untuk Kehidupan yang Lebih Bermakna"
        subtitle="Setiap perjalanan besar selalu memiliki titik awal. Bojonegoro adalah akar tempat kegelisahan dan harapan ini tumbuh—untuk menjangkau lebih banyak manusia melampaui batas geografis."
        breadcrumb="Perjalanan"
        imageSrc="/images/bojonegoro-roots.jpg"
        imageAlt="Ilustrasi akar emas dari Bojonegoro tumbuh menjadi pohon kesadaran"
        imageCaption="Berakar di Bojonegoro · Bertumbuh untuk Nusantara"
      />

      <TerasArchDivider />

      {/* 5-Chapter Vertical Story Timeline */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              <MapPin className="h-3.5 w-3.5" />
              01 · Jejak &amp; Akar Gagasan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Lima Babak{" "}
              <span className="italic text-[var(--accent-gold)]">
                Perjalanan Kami
              </span>
            </h2>
          </Reveal>

          <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-[var(--accent-gold)] before:via-[var(--border-strong)] before:to-transparent sm:before:block">
            {chapters.map((ch, idx) => (
              <Reveal key={ch.phase} delay={0.07 * idx}>
                <div className="relative sm:pl-14">
                  <div className="absolute top-7 left-3 hidden h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--bg-primary)] sm:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
                  </div>

                  <article className="surface-card rounded-3xl p-7 sm:p-9">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                      {ch.phase}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                      {ch.title}
                    </h3>
                    <p className="mt-2 font-serif text-lg italic text-[var(--accent-gold)]">
                      &ldquo;{ch.quote}&rdquo;
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {ch.body}
                    </p>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TerasArchDivider />

      {/* 6 Stages Interactive */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-teal)]">
              02 · Peta Perjalanan Individu
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Enam Tahap{" "}
              <span className="italic text-[var(--accent-gold)]">
                Pertumbuhan Diri
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveSixStages />
          </Reveal>

          {/* Closing Manifesto */}
          <Reveal delay={0.14} className="mt-14">
            <div className="surface-card rounded-3xl p-8 text-center sm:p-14">
              <p className="font-serif text-2xl italic leading-relaxed text-[var(--text-primary)] sm:text-4xl">
                &ldquo;Berakar di Bojonegoro. Bertumbuh bersama manusia.
                Bergerak menuju kehidupan yang lebih bermakna.&rdquo;
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/bergabung"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-[#091a2e]"
                >
                  Jadilah Bagian dari Perjalanan Ini
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
