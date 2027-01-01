import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Instagram,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { pagesData } from "@/config/pages";
import { Reveal } from "@/components/Reveal";
import { SacredGeometryBackdrop } from "@/components/SacredGeometry";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Mari Bergabung",
  description:
    "Bergabung bersama Teras Makna di grup Telegram, dapatkan alamat surel namamu@terasmakna.id, dan ikuti kabar pembukaan ruang digital kami.",
  path: "/bergabung/",
  ogTitle: "Mari Bergabung · Teras Makna Indonesia",
  ogDescription:
    "Gabung grup Telegram resmi Teras Makna untuk obrolan harian, kabar kopdar, dan alamat surel @terasmakna.id.",
});

export default function BergabungPage() {
  const { whatYouFind, whatWeHope } = pagesData.join;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Bergabung", path: "/bergabung/" },
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Above-the-Fold Telegram-First Hero (CTA & QR immediately visible!) */}
      <section className="bg-cosmic-glow relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
        <SacredGeometryBackdrop className="absolute -top-24 right-0 h-[480px] w-[480px] opacity-[0.06]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Jejak halaman" className="mb-5">
            <ol className="flex items-center gap-1.5 font-sans text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent-gold-ink)]">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li
                aria-current="page"
                className="font-medium text-[var(--accent-gold-ink)]"
              >
                Bergabung
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Primary Telegram CTA & Headline (above fold on desktop & mobile!) */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                <Send className="h-3 w-3" aria-hidden="true" />
                Pusat Paguyuban · Telegram
              </span>

              <h1 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-[var(--text-primary)]">
                Setiap Perjalanan Memiliki Awal.{" "}
                <span className="italic text-[var(--accent-gold-ink)]">
                  Mungkin Ini Awal Perjalananmu.
                </span>
              </h1>

              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)]">
                Tidak peduli di mana kamu memulai atau apakah kamu sudah
                menemukan bakatmu — kamu tetap memiliki tempat yang setara di
                Teras Makna. Seluruh obrolan harian dan kabar kopdar berpusat
                di grup Telegram resmi kami.
              </p>

              {/* Primary CTA right above the fold */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={siteConfig.links.telegramCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-7 py-3 text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)] sm:w-auto"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Gabung Grup Telegram
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-[var(--border-strong)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
                >
                  <Instagram
                    className="h-4 w-4 text-[var(--accent-gold-ink)]"
                    aria-hidden="true"
                  />
                  Instagram @terasmakna.id
                </a>
              </div>

              {/* Simple 3-step onboarding */}
              <ol className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-secondary)] sm:grid-cols-3">
                <li className="flex items-start gap-2.5">
                  <span className="font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                    01
                  </span>
                  <span>Buka tautan atau pindai QR Telegram resmi.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                    02
                  </span>
                  <span>Sapa warga lain dan ikuti obrolan yang menyapamu.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-sans text-xs font-semibold tabular-nums text-[var(--accent-gold-ink)]">
                    03
                  </span>
                  <span>
                    Minta aktivasi surel{" "}
                    <strong className="font-medium text-[var(--text-primary)]">
                      @terasmakna.id
                    </strong>{" "}
                    kepada pengurus.
                  </span>
                </li>
              </ol>
            </div>

            {/* Right: Crisp Telegram QR Card (cleaned, zero black wedges) */}
            <div className="lg:col-span-5">
              <div className="surface-card flex flex-col items-center rounded-3xl border-[var(--border-strong)] p-6 text-center sm:p-8">
                <a
                  href={siteConfig.links.telegramCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka grup Telegram resmi Teras Makna di t.me/terasmakna"
                  className="block rounded-2xl bg-white p-3 shadow-md ring-1 ring-[var(--border-subtle)] transition-transform hover:scale-[1.02]"
                >
                  <img
                    src="/images/telegram-qr.webp"
                    alt="Pindai untuk bergabung ke grup Telegram @terasmakna"
                    width={606}
                    height={606}
                    decoding="async"
                    className="h-44 w-44 object-contain sm:h-48 sm:w-48"
                  />
                </a>
                <div className="mt-4 font-sans text-sm font-semibold tracking-[0.04em] text-[var(--accent-gold-ink)]">
                  t.me/terasmakna
                </div>
                <p className="mt-1.5 max-w-[34ch] text-xs leading-relaxed text-[var(--text-muted)]">
                  Pindai lewat kamera ponsel atau tekan gambar untuk langsung
                  menuju grup Telegram resmi Teras Makna.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Benefit: @terasmakna.id Email Perk (safe at 320px!) */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {siteConfig.memberEmailBenefit.badge}
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-balance text-[var(--text-primary)]">
                  {siteConfig.memberEmailBenefit.title}
                </h2>
                <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {siteConfig.memberEmailBenefit.description}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  Mekanisme: setelah bergabung di Telegram dan berkenalan, cukup
                  hubungi pengurus untuk mengajukan nama pilihanmu. Aktivasi
                  dilakukan manual oleh pengurus secara berkala.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-2.5 font-sans text-xs font-semibold break-all text-[var(--accent-gold-ink)] sm:px-4 sm:text-sm">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.memberEmailBenefit.example}</span>
                </div>
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="surface-card-interactive inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
                >
                  <Mail
                    className="h-4 w-4 text-[var(--accent-gold-ink)]"
                    aria-hidden="true"
                  />
                  {siteConfig.links.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What You Find vs What We Hope — semantic h2 + clean open divide-x */}
      <section aria-labelledby="heading-harapan" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
              Sebelum Melangkah
            </span>
            <h2
              id="heading-harapan"
              className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.625rem)] leading-[1.18] font-semibold text-balance text-[var(--text-primary)]"
            >
              Yang Dapat Kamu Temukan &amp; Harapan Kami
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="grid grid-cols-1 gap-10 border-y border-[var(--border-subtle)] py-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[var(--border-subtle)]">
              <div className="md:pr-10">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  Apa yang Bisa Kamu Temukan?
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {whatYouFind.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:pl-10">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                  Apa yang Kami Harapkan?
                </h3>
                <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {whatWeHope}
                </p>
                <blockquote className="mt-6 border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                  &ldquo;Cukup mulai dengan rasa ingin tahu dan kesediaan untuk
                  membuka diri terhadap pengalaman baru.&rdquo;
                </blockquote>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
