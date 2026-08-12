"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { account } from "@/lib/mock";

/**
 * Solde de crédits partagé par la page de facturation et le widget de la
 * sidebar. Sans cet état commun, une recharge afficherait deux montants
 * différents sur le même écran.
 */
const CreditsContext = createContext<{
  balance: number;
  topUp: (amount: number) => void;
} | null>(null);

export function CreditsProvider({ children }: { children: React.ReactNode }) {
  const [balance, setBalance] = useState(account.balance);

  const topUp = useCallback((amount: number) => {
    setBalance((previous) => previous + amount);
  }, []);

  const value = useMemo(() => ({ balance, topUp }), [balance, topUp]);

  return (
    <CreditsContext.Provider value={value}>{children}</CreditsContext.Provider>
  );
}

export function useCredits() {
  const context = useContext(CreditsContext);
  if (!context) {
    throw new Error("useCredits must be used within a CreditsProvider");
  }
  return context;
}
