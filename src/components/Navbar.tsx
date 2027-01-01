"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    const cleanPath = pathname.replace(/\/$/, "") || "/";
    const cleanHref = href.replace(/\/$/, "") || "/";
    return cleanPath === cleanHref;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled
          ? "border-[var(--border-subtle)] bg-[var(--nav-bg)] surface-glass"
          : "border-transparent bg-[var(--bg-primary)]/80"
      }`}
    >
      <nav
        aria-label="Menu Utama"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl"
        >
          <img
            src="/icon-192.png"
            alt="Logo Teras Makna"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[var(--border-strong)] transition-transform duration-500 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.16em] text-[var(--text-primary)] sm:text-base">
              TERAS MAKNA
            </span>
            <span className="mt-1 font-mono text-[11px] tracking-[0.08em] text-[var(--accent-gold-ink)]">
              {siteConfig.domain}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {siteConfig.nav.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors xl:px-3.5 ${
                  active
                    ? "bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Ganti ke tampilan terang"
                : "Ganti ke tampilan gelap"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--border-strong)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/bergabung"
            aria-current={isActive("/bergabung") ? "page" : undefined}
            className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:inline-flex ${
              isActive("/bergabung")
                ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                : "border-[var(--brand-gold-btn)] bg-[var(--brand-gold-btn)] text-[var(--text-on-gold)] hover:opacity-90"
            }`}
          >
            Bergabung
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Tutup menu" : "Buka menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 surface-glass lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-5 py-4">
              {siteConfig.nav.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--accent-gold-soft)] hover:text-[var(--accent-gold-ink)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/bergabung"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--brand-gold-btn)] px-4 py-2.5 text-sm font-semibold text-[var(--text-on-gold)]"
              >
                Mari Bergabung
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
