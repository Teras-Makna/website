"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

export function NotFoundContent() {
  const { dict } = useLocale();
  const nf = (
    dict.pages as {
      notFound?: {
        eyebrow?: string;
        title?: string;
        subtitle?: string;
        homeCta?: string;
        ecosystemCta?: string;
      };
    }
  ).notFound;

  return (
    <section className="bg-cosmic-glow flex min-h-[75svh] items-center justify-center px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold-ink)]">
          {nf?.eyebrow ?? "404 · Jejak Tidak Ditemukan"}
        </span>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-[0.04em] text-[var(--text-primary)] sm:text-5xl">
          {nf?.title ?? "Halaman Ini Belum Tersedia"}
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)]">
          {nf?.subtitle ??
            "Mungkin tautan yang kamu tuju sudah berpindah atau belum sempat dibangun. Kamu bisa kembali ke beranda atau langsung menelusuri ruang tumbuh Teras Makna."}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-gold-btn)] px-6 py-3 text-sm font-semibold text-[var(--text-on-gold)] transition-colors hover:bg-[var(--brand-gold-btn-hover)] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {nf?.homeCta ?? "Kembali ke Beranda"}
          </Link>
          <Link
            href="/ekosistem/"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)] sm:w-auto"
          >
            <Compass
              className="h-4 w-4 text-[var(--accent-gold-ink)]"
              aria-hidden="true"
            />
            {nf?.ecosystemCta ?? "Telusuri Ruang Tumbuh"}
          </Link>
        </div>
      </div>
    </section>
  );
}
