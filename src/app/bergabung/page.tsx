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
import { WaitlistForm } from "@/components/WaitlistForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Mari Bergabung",
  description:
    "Bergabung bersama komunitas Teras Makna melalui grup Telegram, dapatkan identitas email @terasmakna.id, dan masuk daftar tunggu ekosistem digital kami.",
};

export default function BergabungPage() {
  const { whatYouFind, whatWeHope } = pagesData.join;

  return (
    <div>
      <PageHero
        eyebrow="Mari Bergabung"
        title="Setiap Perjalanan Memiliki Awal."
        highlight="Mungkin Ini Awal Perjalananmu."
        subtitle="Tidak peduli di mana kamu memulai, apa latar belakang pendidikanmu, atau apakah kamu sudah menemukan potensimu—kamu tetap memiliki tempat yang setara di Teras Makna."
        breadcrumb="Bergabung"
        variant="editorial"
      />

      {/* Balanced Dual-Column Conversion: Left = Telegram (ACTIVE NOW), Right = Waitlist + Email Perk */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Primary Telegram Card (cleaned QR, zero nested border clutter) */}
            <Reveal className="lg:col-span-5">
              <div className="surface-card relative overflow-hidden rounded-3xl border-[var(--accent-gold)] p-7 sm:p-8">
                <div
                  aria-hidden="true"
                  className="ambient-gold-orb pointer-events-none absolute -top-16 -right-16 h-48 w-48"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-ink)]">
                    <Send className="h-3 w-3" aria-hidden="true" />
                    Langkah 01 · Aktif Sekarang
                  </span>

                  <h2 className="mt-4 font-serif text-3xl font-semibold text-[var(--text-primary)]">
                    Gabung Grup Telegram
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Seluruh diskusi harian, jadwal kopdar tatap muka, dan
                    kolaborasi karya berpusat di grup Telegram resmi kami.
                  </p>

                  {/* Clean square QR frame (dark border stripped via Pillow!) */}
                  <div className="mt-6 flex flex-col items-center text-center">
                    <a
                      href={siteConfig.links.telegramCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-2xl bg-white p-2.5 shadow-lg ring-1 ring-[var(--border-strong)] transition-transform hover:scale-[1.02]"
                    >
                      <img
                        src="/images/telegram-qr.png"
                        alt="QR Code Telegram @terasmakna"
                        width={720}
                        height={720}
                        decoding="async"
                        className="h-44 w-44 object-contain"
                      />
                    </a>
                    <span className="mt-3 font-mono text-xs font-medium tracking-[0.1em] text-[var(--accent-gold-ink)]">
                      t.me/terasmakna
                    </span>
                    <span className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Pindai QR atau klik tombol di bawah
                    </span>
                  </div>

                  <a
                    href={siteConfig.links.telegramCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-5 py-3.5 text-center text-sm font-semibold text-[var(--text-on-gold)] shadow-[0_0_24px_var(--glow-gold)] transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Gabung Grup Telegram
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Direct Social Channels */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center justify-between rounded-xl px-4 py-3.5 text-sm"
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
                  className="surface-card flex items-center justify-between rounded-xl px-4 py-3.5 text-sm"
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

            {/* Right Column: Waitlist Form + Member Email Perk (balanced height!) */}
            <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
              <WaitlistForm />

              <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {siteConfig.memberEmailBenefit.badge}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-gold-ink)]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {siteConfig.memberEmailBenefit.example}
                  </div>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {siteConfig.memberEmailBenefit.title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                  {siteConfig.memberEmailBenefit.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What You Find vs What We Hope — Clean open divide-x comparison (NO twin cards!) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                    Kami tidak menuntutmu menjadi seseorang yang sempurna. Cukup
                    mulai dengan rasa ingin tahu dan kesediaan membuka diri:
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
