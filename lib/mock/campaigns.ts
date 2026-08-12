import type { Batch, Campaign } from "@/lib/types";
import { daysAgo, hoursAgo, minutesAgo } from "@/lib/mock/clock";
import { batches } from "@/lib/mock/batches";

/**
 * Campagnes écrites à la main. Chaque statut est représenté au moins une
 * fois pour que la liste montre toutes les formes du badge, et les cinq
 * campagnes déjà parties portent le nom exact d'un lot : c'est ce nom qui
 * sert de jointure (cf. `campaignBatches`).
 */
export const campaigns: Campaign[] = [
  {
    id: "cmp_soldes",
    name: "Soldes privées août",
    status: "sending",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    senderId: "MAISONRIV",
    listIds: ["list_vip"],
    recipients: 4820,
    body: "{{firstName}}, profitez de -30 % sur toute la boutique jusqu'à dimanche avec le code PRIVE30. STOP au 36180",
    createdAt: hoursAgo(3),
    scheduledAt: minutesAgo(42),
  },
  {
    id: "cmp_collection",
    name: "Collection été",
    status: "scheduled",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    senderId: "MAISONRIV",
    listIds: ["list_newsletter", "list_vip"],
    recipients: 2450,
    body: "La nouvelle collection est en ligne, {{firstName}}. Découvrez-la en avant-première : quiivi.co/collection. STOP au 36180",
    createdAt: hoursAgo(9),
    // Départ dans 21 h : la campagne apparaît avant les envois passés.
    scheduledAt: hoursAgo(-21),
  },
  {
    id: "cmp_rentree",
    name: "Rentrée septembre",
    status: "scheduled",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    senderId: "MAISONRIV",
    listIds: ["list_newsletter", "list_prospects"],
    recipients: 3100,
    body: "Bonne rentrée {{firstName}} ! -15 % sur tout le site avec le code RENTREE15 jusqu'au {{date}}. STOP au 36180",
    createdAt: daysAgo(1),
    scheduledAt: daysAgo(-19),
  },
  {
    id: "cmp_bienvenue",
    name: "Bienvenue nouveaux inscrits",
    status: "completed",
    type: "sms",
    route: "standard",
    flowId: "flow_notifications",
    listIds: ["list_newsletter"],
    recipients: 1850,
    templateId: "tpl_welcome",
    body: "Bienvenue chez {{brand}}, {{firstName}} ! Votre compte est actif. Répondez STOP pour ne plus rien recevoir.",
    createdAt: daysAgo(2),
    scheduledAt: minutesAgo(2180),
  },
  {
    id: "cmp_lyon",
    name: "Ouverture boutique Lyon",
    status: "failed",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    senderId: "MAISONRIV",
    listIds: [],
    audienceLabel: "Import CSV — clients Lyon",
    recipients: 892,
    body: "Notre boutique lyonnaise ouvre samedi, {{firstName}} ! Rendez-vous 12 rue de la République dès 10 h. STOP au 36180",
    createdAt: daysAgo(3),
    scheduledAt: minutesAgo(2900),
    failureReason:
      "Route premium saturée chez l'opérateur : 276 messages n'ont pas pu être remis.",
  },
  {
    id: "cmp_panier",
    name: "Relance panier",
    status: "completed",
    type: "sms",
    route: "premium",
    flowId: "flow_marketing",
    senderId: "MAISONRIV",
    listIds: ["list_cart"],
    recipients: 1240,
    templateId: "tpl_cart",
    body: "Votre panier vous attend, {{firstName}}. Finalisez votre commande avant ce soir : quiivi.co/p/{{orderId}}",
    createdAt: daysAgo(11),
    scheduledAt: minutesAgo(640),
  },
  {
    id: "cmp_fidelite",
    name: "Fidélité juillet",
    status: "completed",
    type: "mms",
    route: "standard",
    flowId: "flow_notifications",
    listIds: ["list_vip", "list_newsletter"],
    recipients: 640,
    templateId: "tpl_coupon",
    body: "Merci de votre fidélité {{firstName}} ! Votre bon de {{amount}} € est joint à ce message. Valable 30 jours.",
    imageUrl: "/mock/mms-coupon.svg",
    createdAt: daysAgo(15),
    scheduledAt: minutesAgo(12600),
  },
  {
    id: "cmp_atelier",
    name: "Invitation atelier photo",
    status: "draft",
    type: "mms",
    route: "standard",
    flowId: "flow_notifications",
    listIds: ["list_beta", "list_vip"],
    recipients: 780,
    templateId: "tpl_ticket",
    body: "{{firstName}}, il reste des places pour l'atelier du {{date}}. Le plan d'accès est en pièce jointe.",
    imageUrl: "/mock/mms-map.svg",
    createdAt: daysAgo(4),
  },
  {
    id: "cmp_enquete",
    name: "Enquête satisfaction",
    status: "draft",
    type: "sms",
    route: "standard",
    flowId: "flow_notifications",
    listIds: ["list_newsletter"],
    recipients: 1420,
    body: "{{firstName}}, deux minutes pour nous aider à progresser ? quiivi.co/avis — merci !",
    createdAt: daysAgo(6),
  },
];

export function getCampaign(id: string): Campaign | undefined {
  return campaigns.find((campaign) => campaign.id === id);
}

/**
 * Lots produits par une campagne. La jointure se fait sur le nom : les lots
 * ne portent pas d'identifiant de campagne, seulement le libellé de leur
 * source, et c'est ce libellé qui s'affiche sur la page Lots.
 */
export function campaignBatches(campaign: Campaign): Batch[] {
  return batches.filter(
    (batch) => batch.source === "campaign" && batch.sourceLabel === campaign.name
  );
}

export interface CampaignTotals {
  total: number;
  delivered: number;
  sent: number;
  failed: number;
  pending: number;
  cost: number;
}

/** Somme des lots d'une campagne ; tout à zéro tant que rien n'est parti. */
export function campaignTotals(campaign: Campaign): CampaignTotals {
  return campaignBatches(campaign).reduce<CampaignTotals>(
    (totals, batch) => ({
      total: totals.total + batch.total,
      delivered: totals.delivered + batch.delivered,
      sent: totals.sent + batch.sent,
      failed: totals.failed + batch.failed,
      pending: totals.pending + batch.pending,
      cost: Number((totals.cost + batch.cost).toFixed(2)),
    }),
    { total: 0, delivered: 0, sent: 0, failed: 0, pending: 0, cost: 0 }
  );
}

/** Part de la campagne déjà traitée, en pourcentage entier. */
export function campaignProgress(campaign: Campaign): number {
  const { total, pending } = campaignTotals(campaign);
  if (total === 0) return 0;
  return Math.round(((total - pending) / total) * 100);
}

export function campaignDeliveryRate(campaign: Campaign): number {
  const { delivered, failed } = campaignTotals(campaign);
  const settled = delivered + failed;
  if (settled === 0) return 0;
  return Number(((delivered / settled) * 100).toFixed(1));
}

export const campaignStats = {
  total: campaigns.length,
  sending: campaigns.filter((campaign) => campaign.status === "sending").length,
  scheduled: campaigns.filter((campaign) => campaign.status === "scheduled")
    .length,
  drafts: campaigns.filter((campaign) => campaign.status === "draft").length,
  /** Destinataires touchés par tout ce qui est déjà parti. */
  reached: campaigns.reduce(
    (sum, campaign) => sum + campaignTotals(campaign).total,
    0
  ),
};
