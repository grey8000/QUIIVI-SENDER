import { extractVariables, type MessageType, type Template } from "@/lib/types";
import { daysAgo, hoursAgo } from "@/lib/mock/clock";

interface Draft {
  id: string;
  name: string;
  type: MessageType;
  body: string;
  imageUrl?: string;
  usageCount: number;
  updatedAt: string;
}

/**
 * Modèles écrits à la main : ce sont des textes métier, pas du remplissage.
 * Les variables ne sont pas déclarées ici — elles sont extraites du corps,
 * donc impossible qu'un modèle annonce une variable qu'il n'utilise pas.
 */
const DRAFTS: Draft[] = [
  {
    id: "tpl_order_shipped",
    name: "Commande expédiée",
    type: "sms",
    body: "Bonjour {{firstName}}, votre commande {{orderId}} vient d'être expédiée. Suivi : quiivi.co/s/{{orderId}}",
    usageCount: 4821,
    updatedAt: hoursAgo(9),
  },
  {
    id: "tpl_otp",
    name: "Code de vérification",
    type: "sms",
    body: "Votre code de vérification est {{code}}. Il expire dans 10 minutes. Ne le partagez avec personne.",
    usageCount: 12408,
    updatedAt: daysAgo(4),
  },
  {
    id: "tpl_appointment",
    name: "Rappel de rendez-vous",
    type: "sms",
    body: "Rappel : votre rendez-vous est prévu {{date}} à {{time}} au {{address}}. Répondez ANNULER pour vous décommander.",
    usageCount: 2196,
    updatedAt: daysAgo(6),
  },
  {
    id: "tpl_promo",
    name: "Offre privée",
    type: "sms",
    body: "{{firstName}}, profitez de -{{discount}} % sur toute la boutique jusqu'à dimanche avec le code {{code}}. STOP au 36180",
    usageCount: 1874,
    updatedAt: daysAgo(11),
  },
  {
    id: "tpl_ticket",
    name: "Billet d'entrée",
    type: "mms",
    body: "Bonjour {{firstName}}, votre billet pour {{event}} est en pièce jointe. À présenter à l'entrée.",
    imageUrl: "/mock/mms-ticket.svg",
    usageCount: 963,
    updatedAt: daysAgo(15),
  },
  {
    id: "tpl_cart",
    name: "Panier abandonné",
    type: "sms",
    body: "Votre panier vous attend, {{firstName}}. Finalisez votre commande avant ce soir : quiivi.co/p/{{cartId}}",
    usageCount: 1420,
    updatedAt: daysAgo(19),
  },
  {
    id: "tpl_coupon",
    name: "Bon de réduction",
    type: "mms",
    body: "Merci de votre fidélité {{firstName}} ! Votre bon de {{amount}} € est joint à ce message. Valable 30 jours.",
    imageUrl: "/mock/mms-coupon.svg",
    usageCount: 741,
    updatedAt: daysAgo(27),
  },
  {
    id: "tpl_welcome",
    name: "Bienvenue",
    type: "sms",
    body: "Bienvenue chez {{brand}}, {{firstName}} ! Votre compte est actif. Répondez STOP pour ne plus rien recevoir.",
    usageCount: 3055,
    updatedAt: daysAgo(38),
  },
];

export const templates: Template[] = DRAFTS.map((draft) => ({
  ...draft,
  variables: extractVariables(draft.body),
}));

export function getTemplate(id: string): Template | undefined {
  return templates.find((template) => template.id === id);
}

/** Variables proposées par les boutons d'insertion de l'éditeur. */
export const TEMPLATE_VARIABLES = [
  "firstName",
  "lastName",
  "code",
  "orderId",
  "date",
  "time",
  "amount",
  "brand",
];
