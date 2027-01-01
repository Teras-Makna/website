"use client";

import React from "react";
import Link from "next/link";
import { Github, Instagram, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65">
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
                  {siteConfig.fullName}
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-sm font-serif text-lg italic leading-relaxed text-[var(--text-secondary)]">
              &ldquo;Berakar di Bojonegoro. Bertumbuh bersama manusia. Bergerak
              menuju kehidupan yang lebih bermakna.&rdquo;
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={siteConfig.links.telegramCommunity}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Grup Telegram Teras Makna"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Teras Makna"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.links.email}`}
                aria-label="Kirim surel ke Teras Makna"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Teras Makna"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Siapa Kami */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
              Siapa Kami
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent-gold-ink)]">
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="hover:text-[var(--accent-gold-ink)]"
                >
                  Tentang Teras Makna
                </Link>
              </li>
              <li>
                <Link
                  href="/nilai"
                  className="hover:text-[var(--accent-gold-ink)]"
                >
                  Nilai &amp; Prinsip
                </Link>
              </li>
              <li>
                <Link
                  href="/perjalanan"
                  className="hover:text-[var(--accent-gold-ink)]"
                >
                  Akar &amp; Perjalanan (Bojonegoro)
                </Link>
              </li>
            </ul>
          </div>

          {/* Ruang & Partisipasi */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold-ink)]">
              Ruang &amp; Kebersamaan
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link
                  href="/ekosistem"
                  className="hover:text-[var(--accent-gold-ink)]"
                >
                  Ruang Tumbuh &amp; Peta Makna
                </Link>
              </li>
              <li>
                <Link
                  href="/komunitas"
                  className="hover:text-[var(--accent-gold-ink)]"
                >
                  Paguyuban Teras Makna
                </Link>
              </li>
              <li>
                <Link
                  href="/program"
                  className="hover:text-[var(--accent-gold-ink)]"
                >
                  Agenda &amp; Kegiatan
                </Link>
              </li>
              <li>
                <Link
                  href="/bergabung"
                  className="font-semibold text-[var(--accent-gold-ink)] hover:underline"
                >
                  Mari Bergabung →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.fullName} ·{" "}
            {siteConfig.domain}
          </span>
          <span className="font-sans text-xs">
            Ruang Merenung, Bertumbuh &amp; Berkarya Bersama
          </span>
        </div>
      </div>
    </footer>
  );
}
