import type { Webhook, WebhookDelivery, WebhookEvent } from "@/lib/types";
import { deliverySucceeded } from "@/lib/types";
import { MOCK_NOW_MS, daysAgo } from "@/lib/mock/clock";
import { seeded } from "@/lib/mock/random";

const MINUTE = 60_000;

export const webhooks: Webhook[] = [
  {
    id: "wh_orders",
    url: "https://api.maisonriviere.fr/hooks/quiivi",
    description: "Statuts d'envoi remontés dans le back-office commandes.",
    events: ["message.sent", "message.delivered", "message.failed"],
    active: true,
    secret: "whsec_7f2c91ae4d0b8356ef1a2c74d9b60e83",
    createdAt: daysAgo(184),
  },
  {
    id: "wh_crm",
    url: "https://crm.maisonriviere.fr/integrations/sms/events",
    description: "Réponses entrantes rattachées aux fiches clients.",
    events: ["message.received", "contact.subscribed"],
    active: true,
    secret: "whsec_2b48d6019fc7a5e3b81d40f96c2ea7d5",
    createdAt: daysAgo(97),
  },
  {
    id: "wh_archive",
    url: "https://hooks.zapier.com/hooks/catch/8842019/quiivi",
    description: "Archivage des campagnes terminées dans un tableur.",
    events: ["campaign.completed"],
    active: false,
    secret: "whsec_a903e5c71d284bf60a7e93b15dc4082f",
    createdAt: daysAgo(41),
  },
];

/** Numéros réutilisés dans les payloads, pour rester cohérent avec le carnet. */
const PHONES = [
  "+33612840371",
  "+33698114502",
  "+33750229148",
  "+33627503916",
  "+33684017725",
];

const rng = seeded(0x5eed_bee5);

/** Identifiant hexadécimal stable, du même format que le reste de l'API. */
function token(length: number): string {
  let out = "";
  for (let index = 0; index < length; index += 1) {
    out += "0123456789abcdef"[rng.int(0, 15)];
  }
  return out;
}

/** Corps de l'événement, calqué sur les exemples de la documentation. */
function requestBody(event: WebhookEvent, at: string): string {
  const envelope = { id: `evt_${token(8)}`, type: event, created_at: at };
  const phone = rng.pick(PHONES);

  if (event === "campaign.completed") {
    return JSON.stringify(
      {
        ...envelope,
        data: {
          id: "cmp_bienvenue",
          name: "Bienvenue nouveaux inscrits",
          recipients: 1850,
          delivered: 1806,
          failed: 32,
        },
      },
      null,
      2
    );
  }

  if (event === "contact.subscribed") {
    return JSON.stringify(
      {
        ...envelope,
        data: {
          id: `ct_${token(6)}`,
          phone,
          lists: ["Newsletter"],
          subscribed: true,
        },
      },
      null,
      2
    );
  }

  if (event === "message.received") {
    return JSON.stringify(
      {
        ...envelope,
        data: {
          id: `msg_${token(8)}`,
          from: phone,
          to: "36180",
          type: "sms",
          route: "standard",
          body: "Bonjour, est-ce que la commande part aujourd'hui ?",
          flow: "flow_notifications",
        },
      },
      null,
      2
    );
  }

  const status = event.slice("message.".length);

  return JSON.stringify(
    {
      ...envelope,
      data: {
        id: `msg_${token(8)}`,
        to: phone,
        from: "36180",
        type: "sms",
        route: "standard",
        status,
        segments: 1,
        flow: "flow_transactional",
        ...(status === "failed" ? { reason: "Numéro invalide" } : {}),
      },
    },
    null,
    2
  );
}

/** Réponse de l'endpoint. Vide sur timeout : il n'y en a jamais eu. */
function responseBody(statusCode: number): string {
  if (statusCode === 0) return "";
  if (statusCode >= 500) {
    return JSON.stringify({ error: "internal_server_error" }, null, 2);
  }
  if (statusCode === 404) {
    return JSON.stringify({ error: "not_found" }, null, 2);
  }
  return JSON.stringify({ received: true }, null, 2);
}

/** `min` = minutes avant l'instant de référence. */
interface DeliveryDraft {
  webhookId: string;
  event: WebhookEvent;
  statusCode: number;
  durationMs: number;
  attempts: number;
  min: number;
}

/**
 * Livraisons écrites à la main : la table doit montrer les quatre issues
 * possibles (2xx, 5xx rejoué puis passé, 404 abandonné, timeout).
 */
const DRAFTS: DeliveryDraft[] = [
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 200, durationMs: 142, attempts: 1, min: 4 },
  { webhookId: "wh_crm", event: "message.received", statusCode: 200, durationMs: 96, attempts: 1, min: 11 },
  { webhookId: "wh_orders", event: "message.sent", statusCode: 200, durationMs: 118, attempts: 1, min: 17 },
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 200, durationMs: 131, attempts: 1, min: 23 },
  { webhookId: "wh_orders", event: "message.failed", statusCode: 500, durationMs: 2480, attempts: 3, min: 38 },
  { webhookId: "wh_crm", event: "contact.subscribed", statusCode: 200, durationMs: 88, attempts: 1, min: 52 },
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 200, durationMs: 127, attempts: 1, min: 64 },
  { webhookId: "wh_orders", event: "message.sent", statusCode: 200, durationMs: 109, attempts: 1, min: 79 },
  { webhookId: "wh_crm", event: "message.received", statusCode: 200, durationMs: 104, attempts: 1, min: 96 },
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 0, durationMs: 10000, attempts: 5, min: 118 },
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 200, durationMs: 136, attempts: 1, min: 145 },
  { webhookId: "wh_crm", event: "message.received", statusCode: 200, durationMs: 92, attempts: 1, min: 173 },
  { webhookId: "wh_orders", event: "message.sent", statusCode: 200, durationMs: 121, attempts: 1, min: 204 },
  { webhookId: "wh_orders", event: "message.failed", statusCode: 200, durationMs: 158, attempts: 2, min: 241 },
  { webhookId: "wh_crm", event: "message.received", statusCode: 404, durationMs: 71, attempts: 5, min: 288 },
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 200, durationMs: 114, attempts: 1, min: 335 },
  { webhookId: "wh_archive", event: "campaign.completed", statusCode: 200, durationMs: 312, attempts: 1, min: 402 },
  { webhookId: "wh_orders", event: "message.sent", statusCode: 200, durationMs: 129, attempts: 1, min: 468 },
  { webhookId: "wh_crm", event: "contact.subscribed", statusCode: 200, durationMs: 84, attempts: 1, min: 551 },
  { webhookId: "wh_orders", event: "message.delivered", statusCode: 200, durationMs: 147, attempts: 1, min: 640 },
  { webhookId: "wh_orders", event: "message.failed", statusCode: 500, durationMs: 3010, attempts: 5, min: 742 },
  { webhookId: "wh_archive", event: "campaign.completed", statusCode: 200, durationMs: 287, attempts: 1, min: 889 },
];

export const webhookDeliveries: WebhookDelivery[] = DRAFTS.map(
  (draft, index) => {
    const at = new Date(MOCK_NOW_MS - draft.min * MINUTE).toISOString();

    return {
      id: `whd_${String(index + 1).padStart(2, "0")}${token(4)}`,
      webhookId: draft.webhookId,
      event: draft.event,
      statusCode: draft.statusCode,
      durationMs: draft.durationMs,
      attempts: draft.attempts,
      at,
      request: requestBody(draft.event, at),
      response: responseBody(draft.statusCode),
    };
  }
);

export function getWebhook(id: string): Webhook | undefined {
  return webhooks.find((webhook) => webhook.id === id);
}

/** Livraisons d'un endpoint, de la plus récente à la plus ancienne. */
export function deliveriesOf(webhookId: string): WebhookDelivery[] {
  return webhookDeliveries.filter(
    (delivery) => delivery.webhookId === webhookId
  );
}

export function lastDelivery(webhookId: string): WebhookDelivery | undefined {
  return deliveriesOf(webhookId)[0];
}

/** Part de livraisons acceptées du premier coup, en pourcentage. */
export function successRate(webhookId: string): number {
  const list = deliveriesOf(webhookId);
  if (list.length === 0) return 0;
  const ok = list.filter(deliverySucceeded).length;
  return Math.round((ok / list.length) * 1000) / 10;
}

export const webhookStats = {
  endpoints: webhooks.length,
  active: webhooks.filter((webhook) => webhook.active).length,
  deliveries: webhookDeliveries.length,
  failed: webhookDeliveries.filter((delivery) => !deliverySucceeded(delivery))
    .length,
};
