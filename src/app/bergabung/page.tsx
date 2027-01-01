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
import { TerasArchDivider } from "@/components/SacredGeometry";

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
      />

      <TerasArchDivider />

      {/* Main Telegram CTA + Email Perk + Waitlist */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Telegram + Email Perk + Socials */}
            <Reveal className="space-y-6 lg:col-span-5">
              {/* Primary Telegram Card */}
              <div className="surface-card relative overflow-hidden rounded-3xl border-[var(--accent-gold)] p-7">
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[var(--accent-gold-soft)] blur-2xl" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    <Send className="h-3 w-3" />
                    Pusat Komunitas · Telegram
                  </span>
                  <h2 className="mt-4 font-serif text-3xl font-semibold">
                    Gabung Grup Telegram Teras Makna
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Seluruh percakapan harian, pengumuman kopdar tatap muka,
                    kolaborasi karya, dan diskusi lintas bidang berpusat di grup
                    Telegram resmi kami.
                  </p>

                  {/* QR Code Telegram */}
                  <div className="mt-5 flex flex-col items-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 text-center">
                    <a
                      href={siteConfig.links.telegramCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] shadow-lg transition-transform hover:scale-[1.02]"
                    >
                      <img
                        src="/images/telegram-qr.png"
                        alt="QR Code Telegram @terasmakna"
                        className="h-44 w-44 object-cover"
                      />
                    </a>
                    <span className="mt-2.5 font-mono text-[11px] tracking-[0.14em] text-[var(--accent-gold)]">
                      t.me/terasmakna
                    </span>
                    <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      Pindai QR atau klik tombol di bawah
                    </span>
                  </div>

                  <a
                    href={siteConfig.links.telegramCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold text-[#091a2e] shadow-[0_0_24px_var(--glow-gold)] transition-all hover:opacity-95"
                  >
                    <Send className="h-4 w-4" />
                    Gabung Menjadi Bagian dari Teras Makna
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Member Email Benefit Card */}
              <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {siteConfig.memberEmailBenefit.badge}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {siteConfig.memberEmailBenefit.title}
                </h3>
                <div className="mt-2.5 inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)]/85 px-3.5 py-1.5 font-mono text-xs text-[var(--accent-gold-bright)]">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  {siteConfig.memberEmailBenefit.example}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {siteConfig.memberEmailBenefit.description}
                </p>
              </div>

              {/* Other channels */}
              <div className="space-y-2.5">
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center justify-between rounded-xl px-4 py-3.5 text-sm"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Instagram className="h-4 w-4 text-[var(--accent-gold)]" />
                    Instagram @terasmakna.id
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>

                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="surface-card flex items-center justify-between rounded-xl px-4 py-3.5 text-sm"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Mail className="h-4 w-4 text-[var(--accent-gold)]" />
                    {siteConfig.links.email}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              </div>
            </Reveal>

            {/* Right Column: Waitlist Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <WaitlistForm />
            </Reveal>
          </div>
        </div>
      </section>

      <TerasArchDivider />

      {/* What You Find vs What We Hope */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <div className="surface-card h-full rounded-3xl p-7 sm:p-9">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  Apa yang Bisa Kamu Temukan?
                </span>
                <ul className="mt-6 space-y-3.5">
                  {whatYouFind.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="surface-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-teal)]">
                    Apa yang Kami Harapkan?
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Kami tidak menuntutmu menjadi seseorang yang sempurna. Cukup
                    mulai dengan rasa ingin tahu dan kesediaan membuka diri:
                  </p>
                  <ul className="mt-5 space-y-3.5">
                    {whatWeHope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[var(--border-subtle)] pt-5 font-serif text-lg italic text-[var(--accent-gold)]">
                  &ldquo;Mari mengenal diri. Mari bertumbuh bersama. Mari
                  menciptakan kehidupan yang lebih bermakna.&rdquo;
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
