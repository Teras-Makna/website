"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type LocaleCode,
  type LocaleDictionary,
} from "./types";

import idDict from "./locales/id.json";
import jvDict from "./locales/jv.json";
import suDict from "./locales/su.json";
import banDict from "./locales/ban.json";
import minDict from "./locales/min.json";
import bjnDict from "./locales/bjn.json";
import nijDict from "./locales/nij.json";
import bugDict from "./locales/bug.json";
import makDict from "./locales/mak.json";
import absDict from "./locales/abs.json";

const STORAGE_KEY = "teras-makna-locale";

const RAW_DICTIONARIES: Record<LocaleCode, Record<string, unknown>> = {
  id: idDict as Record<string, unknown>,
  jv: jvDict as Record<string, unknown>,
  su: suDict as Record<string, unknown>,
  ban: banDict as Record<string, unknown>,
  min: minDict as Record<string, unknown>,
  bjn: bjnDict as Record<string, unknown>,
  nij: nijDict as Record<string, unknown>,
  bug: bugDict as Record<string, unknown>,
  mak: makDict as Record<string, unknown>,
  abs: absDict as Record<string, unknown>,
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return (override !== undefined ? override : base) as T;
  }
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const nextVal = override[key];
    if (nextVal === undefined) continue;
    const baseVal = (base as Record<string, unknown>)[key];
    result[key] =
      isPlainObject(baseVal) && isPlainObject(nextVal)
        ? deepMerge(baseVal, nextVal)
        : nextVal;
  }
  return result as T;
}

interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  dict: LocaleDictionary;
  isDraft: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
      if (saved && SUPPORTED_LOCALES.some((l) => l.code === saved)) {
        setLocaleState(saved);
        document.documentElement.setAttribute("lang", saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = (code: LocaleCode) => {
    setLocaleState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", code);
    }
  };

  const dict = useMemo(() => {
    if (locale === DEFAULT_LOCALE) {
      return idDict as unknown as LocaleDictionary;
    }
    return deepMerge(
      idDict as unknown as LocaleDictionary,
      RAW_DICTIONARIES[locale],
    );
  }, [locale]);

  const isDraft = dict._meta?.status === "draft";

  return (
    <LocaleContext.Provider value={{ locale, setLocale, dict, isDraft }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
