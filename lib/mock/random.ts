/**
 * Générateur pseudo-aléatoire déterministe (mulberry32).
 *
 * Toutes les données de démo sont produites au chargement du module avec une
 * graine fixe : le serveur et le client obtiennent exactement la même chose,
 * donc pas de mismatch d'hydratation. `Math.random()` est proscrit.
 */
export function seeded(seed: number) {
  let state = seed >>> 0;

  function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  return {
    next,
    /** Entier dans [min, max] inclus. */
    int(min: number, max: number) {
      return min + Math.floor(next() * (max - min + 1));
    },
    pick<T>(items: readonly T[]): T {
      return items[Math.floor(next() * items.length)];
    },
    /** `true` avec la probabilité donnée. */
    chance(probability: number) {
      return next() < probability;
    },
  };
}

export type Rng = ReturnType<typeof seeded>;
