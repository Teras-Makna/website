"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SacredGeometryBackdrop } from "./SacredGeometry";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  breadcrumb: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumb,
  imageSrc,
  imageAlt,
  imageCaption,
}: PageHeroProps) {
  return (
    <section className="bg-cosmic-glow relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <SacredGeometryBackdrop className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] opacity-[0.06]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
        >
          <Link href="/" className="hover:text-[var(--accent-gold)]">
            Beranda
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[var(--accent-gold)]">{breadcrumb}</span>
        </motion.div>

        <div
          className={`grid grid-cols-1 gap-10 ${
            imageSrc ? "lg:grid-cols-12 lg:items-center" : ""
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={imageSrc ? "lg:col-span-7" : "max-w-3xl"}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
              {eyebrow}
            </span>

            <h1 className="mt-5 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {title}{" "}
              {highlight && (
                <span className="italic text-[var(--accent-gold)]">
                  {highlight}
                </span>
              )}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {subtitle}
            </p>
          </motion.div>

          {imageSrc && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="lg:col-span-5"
            >
              <div className="surface-card overflow-hidden rounded-3xl p-2.5 shadow-2xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#091a2e]">
                  <img
                    src={imageSrc}
                    alt={imageAlt ?? title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091a2e]/60 via-transparent to-transparent" />
                </div>
                {imageCaption && (
                  <div className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {imageCaption}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
