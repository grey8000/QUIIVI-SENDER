import {
  SHORT_CODE,
  type Batch,
  type Message,
  type MessageStatus,
} from "@/lib/types";
import { countSegments } from "@/lib/sms";
import { MOCK_NOW_MS } from "@/lib/mock/clock";
import { seeded } from "@/lib/mock/random";
import { flows, getFlow } from "@/lib/mock/flows";
import { BODIES_BY_FLOW } from "@/lib/mock/messages";

const MINUTE = 60_000;

type Draft = Omit<Batch, "id" | "cost" | "createdAt"> & {
  /** Minutes avant `MOCK_NOW` ; négatif pour un lot encore à venir. */
  min: number;
};

/**
 * Lots écrits à la main : les compteurs racontent chacun une situation
 * différente (envoi en cours, échec massif, envoi unitaire raté, lot
 * programmé) pour que la page montre toutes les formes de la barre de
 * progression.
 */
const DRAFTS: Draft[] = [
  {
    label: "Soldes privées — clients VIP",
    source: "campaign",
    sourceLabel: "Soldes privées août",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    apiKeyId: "key_marketing",
    total: 4820,
    delivered: 2760,
    sent: 168,
    failed: 60,
    pending: 1832,
    min: 42,
  },
  {
    label: "Codes de connexion",
    source: "flow",
    sourceLabel: "OTP",
    type: "sms",
    route: "premium",
    flowId: "flow_otp",
    apiKeyId: "key_otp",
    total: 1502,
    delivered: 1494,
    sent: 5,
    failed: 3,
    pending: 0,
    min: 190,
  },
  {
    label: "Confirmations de commande",
    source: "flow",
    sourceLabel: "Transactionnel",
    type: "sms",
    route: "standard",
    flowId: "flow_transactional",
    apiKeyId: "key_prod",
    total: 318,
    delivered: 314,
    sent: 2,
    failed: 2,
    pending: 0,
    min: 260,
  },
  {
    label: "Envoi unitaire",
    source: "unit",
    sourceLabel: "Playground",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    apiKeyId: "key_marketing",
    total: 1,
    delivered: 0,
    sent: 0,
    failed: 1,
    pending: 0,
    min: 320,
  },
  {
    label: "Relance panier abandonné",
    source: "campaign",
    sourceLabel: "Relance panier",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    apiKeyId: "key_marketing",
    total: 1240,
    delivered: 1189,
    sent: 21,
    failed: 30,
    pending: 0,
    min: 640,
  },
  {
    label: "Billets — atelier du 16",
    source: "api",
    sourceLabel: "Production",
    type: "mms",
    route: "standard",
    flowId: "flow_transactional",
    apiKeyId: "key_prod",
    total: 208,
    delivered: 201,
    sent: 3,
    failed: 4,
    pending: 0,
    min: 1180,
  },
  {
    label: "Rappels de rendez-vous",
    source: "flow",
    sourceLabel: "Notifications",
    type: "sms",
    route: "standard",
    flowId: "flow_notifications",
    apiKeyId: "key_prod",
    total: 476,
    delivered: 470,
    sent: 4,
    failed: 2,
    pending: 0,
    min: 1620,
  },
  {
    label: "Bienvenue — nouveaux inscrits",
    source: "campaign",
    sourceLabel: "Bienvenue nouveaux inscrits",
    type: "sms",
    route: "standard",
    flowId: "flow_notifications",
    apiKeyId: "key_prod",
    total: 1850,
    delivered: 1806,
    sent: 12,
    failed: 32,
    pending: 0,
    min: 2180,
  },
  {
    label: "Import CSV — clients Lyon",
    source: "campaign",
    sourceLabel: "Ouverture boutique Lyon",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    apiKeyId: "key_marketing",
    total: 892,
    delivered: 604,
    sent: 12,
    failed: 276,
    pending: 0,
    min: 2900,
  },
  {
    label: "Notifications d'expédition",
    source: "flow",
    sourceLabel: "Transactionnel",
    type: "sms",
    route: "standard",
    flowId: "flow_transactional",
    apiKeyId: "key_prod",
    total: 1108,
    delivered: 1092,
    sent: 9,
    failed: 7,
    pending: 0,
    min: 4300,
  },
  {
    label: "Plan d'accès — atelier",
    source: "api",
    sourceLabel: "Production",
    type: "mms",
    route: "standard",
    flowId: "flow_transactional",
    apiKeyId: "key_prod",
    total: 154,
    delivered: 149,
    sent: 2,
    failed: 3,
    pending: 0,
    min: 7400,
  },
  {
    label: "Coupons fidélité",
    source: "campaign",
    sourceLabel: "Fidélité juillet",
    type: "mms",
    route: "standard",
    flowId: "flow_notifications",
    apiKeyId: "key_prod",
    total: 640,
    delivered: 618,
    sent: 8,
    failed: 14,
    pending: 0,
    min: 12600,
  },
  {
    label: "Codes d'inscription",
    source: "flow",
    sourceLabel: "OTP",
    type: "sms",
    route: "premium",
    flowId: "flow_otp",
    apiKeyId: "key_otp",
    total: 743,
    delivered: 739,
    sent: 2,
    failed: 2,
    pending: 0,
    min: 18900,
  },
  {
    label: "Envoi unitaire",
    source: "unit",
    sourceLabel: "Playground",
    type: "sms",
    route: "standard",
    flowId: "flow_transactional",
    apiKeyId: "key_staging",
    total: 1,
    delivered: 1,
    sent: 0,
    failed: 0,
    pending: 0,
    min: 25200,
  },
  {
    label: "Nouvelle collection",
    source: "campaign",
    sourceLabel: "Collection été",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    apiKeyId: "key_marketing",
    total: 2450,
    delivered: 0,
    sent: 0,
    failed: 0,
    pending: 2450,
    min: -1260,
  },
];

/** Coût moyen d'un segment sur le lot ; les MMS ne sont jamais segmentés. */
function estimateCost(draft: Draft): number {
  const unit =
    draft.type === "mms" ? 0.12 : draft.route === "premium" ? 0.085 : 0.045;
  return Number((unit * draft.total).toFixed(2));
}

export const batches: Batch[] = DRAFTS.map((draft, index) => {
  const { min, ...rest } = draft;
  return {
    ...rest,
    id: `bat_${(index + 1).toString().padStart(4, "0")}`,
    cost: estimateCost(draft),
    createdAt: new Date(MOCK_NOW_MS - min * MINUTE).toISOString(),
  };
});

export type BatchStatus = "scheduled" | "sending" | "completed";

export function batchStatus(batch: Batch): BatchStatus {
  if (Date.parse(batch.createdAt) > MOCK_NOW_MS) return "scheduled";
  return batch.pending > 0 ? "sending" : "completed";
}

/** Part du lot déjà traitée, en pourcentage entier. */
export function batchProgress(batch: Batch): number {
  if (batch.total === 0) return 0;
  return Math.round(((batch.total - batch.pending) / batch.total) * 100);
}

export function batchDeliveryRate(batch: Batch): number {
  const settled = batch.delivered + batch.failed;
  if (settled === 0) return 0;
  return Number(((batch.delivered / settled) * 100).toFixed(1));
}

export function getBatch(id: string): Batch | undefined {
  return batches.find((batch) => batch.id === id);
}

const sampleRng = seeded(84021);

function phoneNumber(): string {
  const prefix = sampleRng.pick(["6", "7"]);
  const groups = Array.from({ length: 4 }, () =>
    String(sampleRng.int(0, 99)).padStart(2, "0")
  );
  return `+33 ${prefix} ${groups.join(" ")}`;
}

const MMS_BODIES: Record<string, { body: string; image: string }> = {
  ticket: {
    body: "Votre billet pour samedi est en pièce jointe. À présenter à l'entrée.",
    image: "/mock/mms-ticket.svg",
  },
  coupon: {
    body: "Votre bon de réduction est joint à ce message. Valable 30 jours.",
    image: "/mock/mms-coupon.svg",
  },
  map: {
    body: "Voici le plan d'accès à notre atelier du 24 août.",
    image: "/mock/mms-map.svg",
  },
};

/**
 * Échantillon de messages d'un lot : les statuts sont tirés au prorata des
 * compteurs du lot, et les horodatages sont ancrés sur sa date de départ.
 * L'aperçu reste donc cohérent avec les chiffres affichés au-dessus.
 */
function buildSample(batch: Batch, size = 8): Message[] {
  const flow = getFlow(batch.flowId) ?? flows[0];
  const pool: MessageStatus[] = [];
  const scale = Math.max(1, Math.round(batch.total / size));

  const push = (status: MessageStatus, count: number) => {
    for (let i = 0; i < Math.round(count / scale); i += 1) pool.push(status);
  };
  push("delivered", batch.delivered);
  push("sent", batch.sent);
  push("failed", batch.failed);
  push("pending", batch.pending);
  if (pool.length === 0) pool.push("pending");

  const mmsKeys = Object.keys(MMS_BODIES);
  const smsBodies =
    BODIES_BY_FLOW[batch.flowId] ?? BODIES_BY_FLOW.flow_transactional;
  const startMs = Date.parse(batch.createdAt);

  return Array.from({ length: Math.min(size, batch.total) }, (_, i) => {
    const status = pool[i % pool.length];
    const mms =
      batch.type === "mms"
        ? MMS_BODIES[mmsKeys[sampleRng.int(0, mmsKeys.length - 1)]]
        : undefined;
    const body = mms ? mms.body : sampleRng.pick(smsBodies);
    const { segments, encoding } = countSegments(body);
    const billed = batch.type === "mms" ? 1 : Math.max(segments, 1);
    const unit =
      batch.type === "mms" ? 0.12 : batch.route === "premium" ? 0.085 : 0.045;

    return {
      id: `${batch.id}_msg_${(i + 1).toString().padStart(2, "0")}`,
      direction: "outbound",
      type: batch.type,
      route: batch.route,
      status,
      to: phoneNumber(),
      from: batch.route === "premium" ? (flow.senderId ?? SHORT_CODE) : SHORT_CODE,
      body,
      imageUrl: mms?.image,
      segments: billed,
      encoding,
      cost: Number((unit * billed).toFixed(3)),
      flowId: batch.flowId,
      apiKeyId: batch.apiKeyId,
      batchId: batch.id,
      createdAt: new Date(startMs + i * 1400).toISOString(),
      events: [],
    } satisfies Message;
  });
}

/** Échantillons calculés une fois au chargement, donc stables entre les rendus. */
const samples = new Map(batches.map((batch) => [batch.id, buildSample(batch)]));

export function batchSample(batchId: string): Message[] {
  return samples.get(batchId) ?? [];
}

export const batchTotals = {
  sent: batches.reduce((sum, batch) => sum + batch.total - batch.pending, 0),
  delivered: batches.reduce((sum, batch) => sum + batch.delivered, 0),
  failed: batches.reduce((sum, batch) => sum + batch.failed, 0),
  running: batches.filter((batch) => batchStatus(batch) === "sending").length,
};
