"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import { defaultLocale, type Locale } from "./config";
import { dictionaries, type Dictionary } from "./dictionaries";

interface I18nContextValue {
  locale: Locale;
  dict: Dictionary;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const value = useMemo<I18nContextValue>(
    () => ({ locale, dict: dictionaries[locale] }),
    [locale],
  );

  useEffect(() => {
    const blockImageDrag = (event: DragEvent) => {
      if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
      }
    };
    document.addEventListener("dragstart", blockImageDrag);
    return () => document.removeEventListener("dragstart", blockImageDrag);
  }, []);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    return { locale: defaultLocale, dict: dictionaries[defaultLocale] };
  }
  return context;
}
