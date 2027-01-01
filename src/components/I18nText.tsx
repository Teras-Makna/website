"use client";

import React from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { LocaleDictionary } from "@/i18n/types";

export function I18nUiText({ k }: { k: keyof LocaleDictionary["ui"] }) {
  const { dict } = useLocale();
  return <>{dict.ui[k]}</>;
}

export function I18nSiteText({
  k,
}: {
  k: "fullName" | "subtitle" | "tagline" | "shortQuote" | "description";
}) {
  const { dict } = useLocale();
  return <>{dict.site[k]}</>;
}
