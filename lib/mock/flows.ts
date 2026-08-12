import type { ApiKey, Flow } from "@/lib/types";
import { daysAgo, hoursAgo, minutesAgo } from "@/lib/mock/clock";

/**
 * Clés API de démonstration. Le token complet n'existe nulle part : seule la
 * version masquée est stockée, comme sur une vraie plateforme.
 */
export const apiKeys: ApiKey[] = [
  {
    id: "key_prod",
    name: "Production",
    masked: "qvi_live_••••••••••••3f9a",
    permission: "full",
    createdAt: daysAgo(214),
    lastUsedAt: minutesAgo(3),
  },
  {
    id: "key_marketing",
    name: "Marketing",
    masked: "qvi_live_••••••••••••b71c",
    permission: "sending",
    createdAt: daysAgo(96),
    lastUsedAt: hoursAgo(5),
  },
  {
    id: "key_otp",
    name: "Authentification",
    masked: "qvi_live_••••••••••••d204",
    permission: "sending",
    createdAt: daysAgo(88),
    lastUsedAt: minutesAgo(12),
  },
  {
    id: "key_analytics",
    name: "Analytics (lecture)",
    masked: "qvi_live_••••••••••••4e60",
    permission: "readonly",
    createdAt: daysAgo(45),
    lastUsedAt: hoursAgo(19),
  },
  {
    id: "key_staging",
    name: "Staging",
    masked: "qvi_test_••••••••••••8ac1",
    permission: "full",
    createdAt: daysAgo(31),
  },
];

/**
 * Les flux regroupent le trafic par usage. Chacun est rattaché à une clé API
 * et porte une route par défaut ; le sender ID n'est renseigné que sur les
 * flux premium.
 */
export const flows: Flow[] = [
  {
    id: "flow_transactional",
    name: "Transactionnel",
    color: "bg-violet-500",
    apiKeyId: "key_prod",
    defaultRoute: "standard",
    sent30d: 8420,
    deliveryRate: 99.1,
  },
  {
    id: "flow_marketing",
    name: "Marketing",
    color: "bg-rose-500",
    apiKeyId: "key_marketing",
    defaultRoute: "premium",
    senderId: "MAISONRIV",
    sent30d: 5130,
    deliveryRate: 97.4,
  },
  {
    id: "flow_notifications",
    name: "Notifications",
    color: "bg-amber-500",
    apiKeyId: "key_prod",
    defaultRoute: "standard",
    sent30d: 3268,
    deliveryRate: 98.6,
  },
  {
    id: "flow_otp",
    name: "OTP",
    color: "bg-emerald-500",
    apiKeyId: "key_otp",
    defaultRoute: "premium",
    senderId: "QUIIVI",
    sent30d: 2745,
    deliveryRate: 99.4,
  },
];

export function getFlow(id: string): Flow | undefined {
  return flows.find((flow) => flow.id === id);
}

export function getApiKey(id: string): ApiKey | undefined {
  return apiKeys.find((key) => key.id === id);
}

/** Flux rattachés à une clé — une clé peut en servir plusieurs. */
export function flowsForKey(apiKeyId: string): Flow[] {
  return flows.filter((flow) => flow.apiKeyId === apiKeyId);
}

const sent30d = flows.reduce((sum, flow) => sum + flow.sent30d, 0);

export const flowStats = {
  count: flows.length,
  premium: flows.filter((flow) => flow.defaultRoute === "premium").length,
  sent30d,
  /**
   * Moyenne pondérée par le volume : sans ça un petit flux parfait tirerait
   * le taux global vers le haut autant qu'un gros flux.
   */
  deliveryRate:
    Math.round(
      (flows.reduce((sum, flow) => sum + flow.sent30d * flow.deliveryRate, 0) /
        Math.max(sent30d, 1)) *
        10
    ) / 10,
};
