import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/lib/i18n";
import { MOCK_NOW_MS } from "@/lib/mock/clock";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Fuseau figé : sans ça, un rendu serveur dans un autre fuseau que le
// navigateur produirait un mismatch d'hydratation sur chaque date.
const TIME_ZONE = "Europe/Paris";

const locales: Record<Locale, string> = { fr: "fr-FR", en: "en-US" };

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locales[locale], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

export function formatTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locales[locale], {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

export function formatDateTime(iso: string, locale: Locale): string {
  return `${formatDate(iso, locale)} · ${formatTime(iso, locale)}`;
}

/** Écart relatif à l'instant figé de la maquette (jamais l'heure réelle). */
export function formatRelative(iso: string, locale: Locale): string {
  const diffMs = MOCK_NOW_MS - Date.parse(iso);
  const minutes = Math.round(diffMs / 60_000);
  const formatter = new Intl.RelativeTimeFormat(locales[locale], {
    numeric: "auto",
    style: "short",
  });

  // Sous la minute, « il y a 0 min » se lit mal : on renvoie « maintenant ».
  if (Math.abs(diffMs) < 60_000) return formatter.format(0, "second");
  if (Math.abs(minutes) < 60) return formatter.format(-minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return formatter.format(-hours, "hour");
  const days = Math.round(hours / 24);
  if (Math.abs(days) < 30) return formatter.format(-days, "day");
  return formatDate(iso, locale);
}

/**
 * Clé de jour (YYYY-MM-DD) dans le fuseau de la maquette. `fr-CA` produit
 * nativement ce format, ce qui évite de recomposer la date à la main.
 */
export function dayKeyOf(iso: string): string {
  return new Intl.DateTimeFormat("fr-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locales[locale]).format(value);
}

export function formatCurrency(
  value: number,
  locale: Locale,
  fractionDigits = 2
): string {
  return new Intl.NumberFormat(locales[locale], {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/**
 * `+33612840371` → `+33 6 12 84 03 71`, la forme utilisée par le carnet de
 * contacts. Un numéro d'un autre format est renvoyé tel quel.
 */
export function formatPhone(compact: string): string {
  const match = /^\+33(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(compact);
  if (!match) return compact;
  return `+33 ${match.slice(1).join(" ")}`;
}

/** Masque tout sauf les quatre derniers caractères. */
export function maskToken(token: string): string {
  if (token.length <= 4) return token;
  return `${"•".repeat(8)}${token.slice(-4)}`;
}
