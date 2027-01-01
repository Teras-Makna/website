import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { pagesData } from "@/config/pages";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Mari Bergabung",
  description:
    "Bergabung bersama Teras Makna di grup Telegram, dapatkan alamat surel namamu@terasmakna.id, dan ikuti kabar pembukaan ruang digital kami.",
  alternates: { canonical: "/bergabung/" },
  openGraph: {
    title: "Mari Bergabung · Teras Makna Indonesia",
    description:
      "Gabung grup Telegram resmi Teras Makna untuk obrolan harian, kabar kopdar, dan alamat surel @terasmakna.id.",
    url: "/bergabung/",
  },
};

export default function BergabungPage() {
  const { whatYouFind, whatWeHope } = pagesData.join;

  return (
    <div>
      <PageHero
        eyebrow="Mari Bergabung"
        title="Setiap Perjalanan Memiliki Awal."
        highlight="Mungkin Ini Awal Perjalananmu."
        subtitle="Tidak peduli di mana kamu memulai, apa latar belakang sekolahmu, atau apakah kamu sudah menemukan bakatmu — kamu tetap memiliki tempat yang setara di Teras Makna."
        breadcrumb="Bergabung"
        variant="editorial"
      />

      {/* Focused, Balanced Telegram-First Conversion (NO WaitlistForm!) */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Primary Telegram Card + Clean QR */}
            <Reveal className="lg:col-span-6">
              <div className="surface-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-[var(--accent-gold)] p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="ambient-gold-orb pointer-events-none absolute -top-16 -right-16 h-56 w-56"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                    <Send className="h-3 w-3" aria-hidden="true" />
                    Pusat Paguyuban · Telegram
                  </span>

                  <h2 className="mt-5 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                    Gabung Grup Telegram Teras Makna
                  </h2>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    Seluruh obrolan harian, kabar temu darat (kopdar), kerja
                    bersama, hingga antrean pembukaan Ruang Tulis, Ruang Pulih,
                    dan Ruang Karya berpusat di grup Telegram resmi kami.
                  </p>

                  <div className="mt-7 flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
                    <a
                      href={siteConfig.links.telegramCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block shrink-0 rounded-2xl bg-white p-2.5 shadow-lg ring-1 ring-[var(--border-strong)] transition-transform hover:scale-[1.02]"
                    >
                      <img
                        src="/images/telegram-qr.png"
                        alt="Kode QR Telegram @terasmakna"
                        width={720}
                        height={720}
                        decoding="async"
                        className="h-36 w-36 object-contain"
                      />
                    </a>
                    <div className="mt-4 sm:mt-0">
                      <div className="font-mono text-sm font-semibold tracking-[0.06em] text-[var(--accent-gold-ink)]">
                        t.me/terasmakna
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        Pindai kode QR ini lewat kamera ponsel atau tekan tombol
                        di bawah untuk langsung masuk ke grup.
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={siteConfig.links.telegramCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3.5 text-center text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Gabung Grup Telegram
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* Right: Member Email Perk + Other Direct Channels */}
            <Reveal
              delay={0.08}
              className="flex flex-col justify-between gap-6 lg:col-span-6"
            >
              {/* Email Benefit Card */}
              <div className="flex-1 rounded-3xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] p-8 sm:p-10">
                <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {siteConfig.memberEmailBenefit.badge}
                </div>
                <h2 className="mt-4 font-serif text-3xl font-semibold text-[var(--text-primary)]">
                  {siteConfig.memberEmailBenefit.title}
                </h2>
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 font-mono text-sm font-medium text-[var(--accent-gold-ink)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.memberEmailBenefit.example}
                </div>
                <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {siteConfig.memberEmailBenefit.description}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  Cara mendapatkannya cukup sapa pengurus setelah bergabung di
                  grup Telegram resmi kami.
                </p>
              </div>

              {/* Other Direct Channels */}
              <div className="space-y-3">
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center justify-between rounded-2xl px-5 py-4 text-sm"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Instagram
                      className="h-4 w-4 text-[var(--accent-gold-ink)]"
                      aria-hidden="true"
                    />
                    Instagram @terasmakna.id
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="surface-card flex items-center justify-between rounded-2xl px-5 py-4 text-sm"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Mail
                      className="h-4 w-4 text-[var(--accent-gold-ink)]"
                      aria-hidden="true"
                    />
                    {siteConfig.links.email}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What You Find vs What We Hope — Clean open divide-x comparison */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 border-y border-[var(--border-subtle)] py-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[var(--border-subtle)]">
              <div className="md:pr-10">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-ink)]">
                  Apa yang Bisa Kamu Temukan?
                </span>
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

              <div className="flex flex-col justify-between md:pl-10">
                <div>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-teal)]">
                    Apa yang Kami Harapkan?
                  </span>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    Kami tidak menuntutmu menjadi sempurna. Cukup mulai dengan
                    rasa ingin tahu dan kesediaan membuka diri:
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {whatWeHope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-primary)]"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <blockquote className="mt-8 border-l-2 border-[var(--accent-gold)] pl-4 font-serif text-xl italic text-[var(--accent-gold)]">
                  &ldquo;Mari mengenal diri. Mari bertumbuh bersama. Mari
                  menciptakan kehidupan yang lebih bermakna.&rdquo;
                </blockquote>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
