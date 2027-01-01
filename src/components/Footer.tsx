"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { TerasEmblem } from "./SacredGeometry";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <TerasEmblem className="h-10 w-10 text-[var(--accent-gold)]" />
              <div>
                <div className="font-display text-base font-semibold tracking-[0.18em] text-[var(--text-primary)]">
                  TERAS MAKNA
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Teras Makna"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.links.email}`}
                aria-label="Email Teras Makna"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Jelajahi */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              Jelajahi Ruang
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent-gold)]">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-[var(--accent-gold)]">
                  Tentang Teras Makna
                </Link>
              </li>
              <li>
                <Link href="/ekosistem" className="hover:text-[var(--accent-gold)]">
                  Ekosistem &amp; Graf Makna
                </Link>
              </li>
              <li>
                <Link href="/perjalanan" className="hover:text-[var(--accent-gold)]">
                  Akar &amp; Perjalanan (Bojonegoro)
                </Link>
              </li>
            </ul>
          </div>

          {/* Komunitas */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              Komunitas &amp; Partisipasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/komunitas" className="hover:text-[var(--accent-gold)]">
                  Komunitas Teras Makna
                </Link>
              </li>
              <li>
                <Link href="/program" className="hover:text-[var(--accent-gold)]">
                  Program &amp; Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/nilai" className="hover:text-[var(--accent-gold)]">
                  Nilai &amp; Prinsip
                </Link>
              </li>
              <li>
                <Link
                  href="/bergabung"
                  className="font-medium text-[var(--accent-gold)] hover:underline"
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
          <span className="font-mono text-[11px]">
            Ruang Refleksi, Pertumbuhan &amp; Kolaborasi
          </span>
        </div>
      </div>
    </footer>
  );
}
