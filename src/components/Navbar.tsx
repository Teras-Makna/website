"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLocale } from "@/i18n/LocaleProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DraftLocaleBanner } from "./DraftLocaleBanner";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { dict } = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Accessible Escape & focus trap + focus restore to hamburger button
  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
      : [];
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    const cleanPath = pathname.replace(/\/$/, "") || "/";
    const cleanHref = href.replace(/\/$/, "") || "/";
    return cleanPath === cleanHref;
  };

  const toTrailing = (href: string) =>
    href === "/" ? "/" : href.endsWith("/") ? href : `${href}/`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled
          ? "border-[var(--border-subtle)] bg-[var(--nav-bg)] backdrop-blur-md"
          : "border-transparent bg-[var(--bg-primary)]/85"
      }`}
    >
      <nav
        aria-label={dict.ui.navAriaLabel}
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl py-1"
        >
          <img
            src="/icon-192.png"
            alt="Logo Teras Makna"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-full ring-1 ring-[var(--border-strong)] transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.15em] text-[var(--text-primary)] sm:text-base">
              TERAS MAKNA
            </span>
            <span className="mt-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[var(--accent-gold-ink)]">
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
                href={toTrailing(link.href)}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full px-3 text-xs font-medium tracking-wide transition-colors xl:px-3.5 ${
                  active
                    ? "bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--accent-gold-ink)]"
                }`}
              >
                {dict.nav[link.href] ?? link.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? dict.ui.themeToLight : dict.ui.themeToDark
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-gold-ink)] transition-colors hover:border-[var(--border-strong)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/bergabung/"
            aria-current={isActive("/bergabung") ? "page" : undefined}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold tracking-wide transition-colors sm:px-4 ${
              isActive("/bergabung")
                ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                : "border-[var(--brand-gold-btn)] bg-[var(--brand-gold-btn)] text-[var(--text-on-gold)] hover:bg-[var(--brand-gold-btn-hover)]"
            }`}
          >
            <span className="hidden sm:inline">{dict.ui.joinCta}</span>
            <span className="inline sm:hidden">{dict.ui.joinCtaShort}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? dict.ui.menuClose : dict.ui.menuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* GPU-composited Mobile Drawer (CSS grid + opacity, zero layout reflow) */}
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        aria-hidden={!mobileOpen}
        className={`overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] transition-[opacity,transform,visibility] duration-200 lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none fixed inset-x-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex max-h-[calc(100dvh-72px)] flex-col space-y-1 overflow-y-auto overscroll-contain px-5 py-4">
          {siteConfig.nav.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={toTrailing(link.href)}
                aria-current={active ? "page" : undefined}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent-gold-soft)] text-[var(--accent-gold-ink)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--accent-gold-soft)] hover:text-[var(--accent-gold-ink)]"
                }`}
              >
                {dict.nav[link.href] ?? link.label}
              </Link>
            );
          })}
          <Link
            href="/bergabung/"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--brand-gold-btn)] px-4 text-sm font-semibold text-[var(--text-on-gold)] hover:bg-[var(--brand-gold-btn-hover)]"
              >
                {dict.ui.joinCtaDrawer}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
        </div>
      </div>
      <DraftLocaleBanner />
    </header>
  );
}
