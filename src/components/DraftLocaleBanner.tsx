"use client";

import React from "react";
import { Info } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { siteConfig } from "@/config/site";

export function DraftLocaleBanner() {
  const { isDraft, dict } = useLocale();
  if (!isDraft) return null;

  return (
    <div
      role="status"
      className="border-b border-[var(--border-subtle)] bg-[var(--accent-gold-soft)] px-4 py-2 text-center text-xs text-[var(--text-primary)]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <Info
          className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold-ink)]"
          aria-hidden="true"
        />
        <span>{dict.ui.langDraftNotice}</span>
        <a
          href={siteConfig.links.telegramCommunity}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[var(--accent-gold-ink)] underline-offset-2 hover:underline"
        >
          {dict.ui.langHelpLink}
        </a>
      </div>
    </div>
  );
}
