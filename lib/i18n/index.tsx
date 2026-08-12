"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";

export type Locale = "fr" | "en";
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, fr };

const STORAGE_KEY = "quiivi-locale";
const DEFAULT_LOCALE: Locale = "fr";

/**
 * La langue vit dans localStorage, pas dans un state React : le HTML rendu
 * côté serveur ne peut pas la connaître. `useSyncExternalStore` lit la valeur
 * réelle côté client et `getServerSnapshot` renvoie le défaut, ce qui évite
 * à la fois le mismatch d'hydratation et le setState dans un effet.
 */
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readLocale(): Locale {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "en" || stored === "fr" ? stored : DEFAULT_LOCALE;
}

function serverLocale(): Locale {
  return DEFAULT_LOCALE;
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  d: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, serverLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    emit();
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, d: dictionaries[locale] }),
    [locale, setLocale]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return ctx;
}
