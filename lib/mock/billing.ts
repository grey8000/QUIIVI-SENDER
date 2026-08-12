import type { Invoice } from "@/lib/types";
import { daysAgo } from "@/lib/mock/clock";
import { overviewStats } from "@/lib/mock/stats";

/** Montants proposés en un clic sur la page de facturation. */
export const TOP_UP_PRESETS = [10, 50, 100, 500];

export const paymentMethod = {
  brand: "Visa",
  last4: "4242",
  expiry: "08 / 2029",
};

export const invoices: Invoice[] = [
  {
    id: "inv_0184",
    number: "QS-2026-0184",
    amount: 200,
    status: "pending",
    issuedAt: daysAgo(1),
  },
  {
    id: "inv_0161",
    number: "QS-2026-0161",
    amount: 500,
    status: "paid",
    issuedAt: daysAgo(22),
  },
  {
    id: "inv_0143",
    number: "QS-2026-0143",
    amount: 100,
    status: "paid",
    issuedAt: daysAgo(51),
  },
  {
    id: "inv_0118",
    number: "QS-2026-0118",
    amount: 250,
    status: "paid",
    issuedAt: daysAgo(83),
  },
];

/**
 * Prix moyen constaté sur les 30 derniers jours, mix de SMS standard, de
 * premium et de MMS. La dépense se déduit du volume affiché sur le dashboard :
 * une seconde valeur écrite à la main finirait par le contredire.
 */
const BLENDED_UNIT_PRICE = 0.058;

export const spent30d =
  Math.round(overviewStats.sent30d * BLENDED_UNIT_PRICE * 100) / 100;

export const billingStats = {
  spent30d,
  volume30d: overviewStats.sent30d,
  unitPrice: BLENDED_UNIT_PRICE,
};
