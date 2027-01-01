"use client";

import React from "react";
import Link from "next/link";
import { Github, Instagram, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";

export function Footer() {
  const { dict } = useLocale();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 rounded-xl">
              <img
                src="/icon-192.png"
                alt="Logo Teras Makna"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-full ring-1 ring-[var(--border-strong)]"
              />
              <div>
                <div className="font-display text-base font-semibold tracking-[0.16em] text-[var(--text-primary)]">
                  TERAS MAKNA
                </div>
                <div className="font-sans text-xs font-medium tracking-[0.08em] text-[var(--accent-gold-ink)]">
                  {dict.site.fullName}
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-sm font-serif text-lg italic leading-relaxed text-[var(--text-secondary)]">
              &ldquo;{dict.ui.footerTagline}&rdquo;
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={siteConfig.links.telegramCommunity}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Grup Telegram Teras Makna"
                className="surface-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--accent-gold-ink)]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Teras Makna"
                className="surface-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--accent-gold-ink)]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.links.email}`}
                aria-label="Kirim surel ke Teras Makna"
                className="surface-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--accent-gold-ink)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Teras Makna"
                className="surface-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--accent-gold-ink)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Siapa Kami */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
              {dict.ui.footerColAbout}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/"] ?? "Beranda"}
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/tentang"] ?? "Tentang Teras Makna"}
                </Link>
              </li>
              <li>
                <Link
                  href="/nilai/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/nilai"] ?? "Nilai & Prinsip"}
                </Link>
              </li>
              <li>
                <Link
                  href="/perjalanan/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/perjalanan"] ?? "Akar & Perjalanan"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Ruang & Partisipasi */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
              {dict.ui.footerColSpace}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link
                  href="/ekosistem/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/ekosistem"] ?? "Ruang Tumbuh"}
                </Link>
              </li>
              <li>
                <Link
                  href="/komunitas/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/komunitas"] ?? "Paguyuban"}
                </Link>
              </li>
              <li>
                <Link
                  href="/program/"
                  className="inline-flex min-h-[36px] items-center hover:text-[var(--accent-gold-ink)]"
                >
                  {dict.nav["/program"] ?? "Agenda & Kegiatan"}
                </Link>
              </li>
              <li>
                <Link
                  href="/bergabung/"
                  className="inline-flex min-h-[36px] items-center font-semibold text-[var(--accent-gold-ink)] hover:underline"
                >
                  {dict.ui.footerJoinLink}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {dict.site.fullName} ·{" "}
            {siteConfig.domain}
          </span>
          <span className="font-sans text-xs">{dict.ui.footerMotto}</span>
        </div>
      </div>
    </footer>
  );
}
