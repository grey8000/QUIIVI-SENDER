/**
 * Horloge figée de la maquette. Aucune date n'est lue depuis l'horloge
 * système : tout se calcule à partir de `MOCK_NOW`, ce qui garde les
 * captures d'écran et les rendus serveur/client identiques.
 *
 * 2026-08-12 14:32 à Paris.
 */
export const MOCK_NOW = "2026-08-12T12:32:00.000Z";

export const MOCK_NOW_MS = Date.parse(MOCK_NOW);

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** ISO du moment situé `minutes` minutes avant l'instant de référence. */
export function minutesAgo(minutes: number): string {
  return new Date(MOCK_NOW_MS - minutes * MINUTE).toISOString();
}

export function hoursAgo(hours: number): string {
  return new Date(MOCK_NOW_MS - hours * HOUR).toISOString();
}

export function daysAgo(days: number): string {
  return new Date(MOCK_NOW_MS - days * DAY).toISOString();
}

/** Minuit (UTC) du jour situé `days` jours avant la référence. */
export function dayKey(days: number): string {
  return new Date(MOCK_NOW_MS - days * DAY).toISOString().slice(0, 10);
}
