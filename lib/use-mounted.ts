"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/**
 * `false` pendant le rendu serveur et la première passe d'hydratation, `true`
 * ensuite. Sert aux composants qui ont besoin du DOM (portails, recharts) ou
 * qui liraient une valeur absente du HTML serveur.
 *
 * Écrit avec `useSyncExternalStore` plutôt qu'un `useEffect(() => setState)` :
 * même résultat, sans le rendu en cascade que signale react-hooks.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(noop, clientSnapshot, serverSnapshot);
}
