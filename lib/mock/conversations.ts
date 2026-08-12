import type {
  Conversation,
  ConversationMessage,
  MessageType,
} from "@/lib/types";
import { MOCK_NOW_MS } from "@/lib/mock/clock";

/**
 * Les fils sont écrits à la main : c'est le contenu même de la page, et un
 * échange crédible ne se génère pas au hasard. Chaque réplique est datée en
 * minutes avant `MOCK_NOW`.
 *
 * Tous les fils vivent sur un flux standard : les réponses entrantes n'existent
 * qu'en SMS standard et en MMS (cf. `allowsReplies`).
 */
type Line = {
  in?: boolean;
  min: number;
  body: string;
  image?: string;
};

interface Thread {
  name?: string;
  phone: string;
  type: MessageType;
  flowId: string;
  unread: number;
  lines: Line[];
}

const THREADS: Thread[] = [
  {
    name: "Léa Fontaine",
    phone: "+33 6 12 44 08 91",
    type: "sms",
    flowId: "flow_notifications",
    unread: 2,
    lines: [
      {
        min: 1470,
        body: "Votre table est réservée ce soir à 20 h — répondez OUI pour confirmer.",
      },
      { in: true, min: 1465, body: "OUI" },
      { min: 1462, body: "Parfait, c'est confirmé. À ce soir !" },
      {
        in: true,
        min: 38,
        body: "Bonjour, est-ce que je peux décaler à 20 h 30 finalement ?",
      },
      { in: true, min: 35, body: "Nous serons 4 au lieu de 3." },
    ],
  },
  {
    name: "Marc Delaunay",
    phone: "+33 7 61 20 55 03",
    type: "sms",
    flowId: "flow_transactional",
    unread: 1,
    lines: [
      {
        min: 180,
        body: "Votre commande #48210 vient d'être expédiée. Suivi : quiivi.co/s/48210",
      },
      {
        in: true,
        min: 95,
        body: "Je n'ai pas reçu le colis, pouvez-vous vérifier ?",
      },
    ],
  },
  {
    name: "Sofia Benali",
    phone: "+33 6 88 74 12 40",
    type: "mms",
    flowId: "flow_transactional",
    unread: 1,
    lines: [
      {
        min: 400,
        body: "Votre billet pour samedi est en pièce jointe. À présenter à l'entrée.",
        image: "/mock/mms-ticket.svg",
      },
      { in: true, min: 388, body: "Reçu, merci !" },
    ],
  },
  {
    phone: "+33 7 04 91 63 27",
    type: "sms",
    flowId: "flow_notifications",
    unread: 0,
    lines: [
      {
        min: 2900,
        body: "Nouvelle connexion détectée sur votre compte. Ce n'était pas vous ? Répondez STOP.",
      },
      { in: true, min: 2880, body: "STOP" },
      {
        min: 2879,
        body: "Vous êtes désinscrit. Vous ne recevrez plus de messages de notre part.",
      },
    ],
  },
  {
    name: "Antoine Mercier",
    phone: "+33 6 35 78 90 12",
    type: "sms",
    flowId: "flow_notifications",
    unread: 0,
    lines: [
      {
        min: 4300,
        body: "Rappel : votre rendez-vous est demain à 9 h 30 au 12 rue des Lilas.",
      },
      {
        in: true,
        min: 4290,
        body: "Bonjour, je voudrais décaler mon rendez-vous à jeudi si c'est possible.",
      },
      {
        min: 4280,
        body: "Bien sûr, nous vous proposons jeudi 14 h. Cela vous convient ?",
      },
      { in: true, min: 4268, body: "C'est noté, merci !" },
    ],
  },
  {
    name: "Julie Roussel",
    phone: "+33 7 22 46 81 55",
    type: "mms",
    flowId: "flow_transactional",
    unread: 0,
    lines: [
      {
        min: 8000,
        body: "Voici le plan d'accès à notre atelier du 24 août.",
        image: "/mock/mms-map.svg",
      },
      { in: true, min: 7988, body: "Super, à samedi" },
    ],
  },
  {
    name: "Hugo Meyer",
    phone: "+33 6 47 03 29 88",
    type: "sms",
    flowId: "flow_transactional",
    unread: 0,
    lines: [
      {
        min: 12000,
        body: "Votre colis est disponible en point relais jusqu'au 19 août.",
      },
      { in: true, min: 11950, body: "Vous êtes ouverts dimanche ?" },
      {
        min: 11940,
        body: "Le point relais est ouvert de 9 h à 13 h le dimanche.",
      },
    ],
  },
  {
    name: "Camille Perrot",
    phone: "+33 7 88 15 60 34",
    type: "sms",
    flowId: "flow_transactional",
    unread: 0,
    lines: [
      {
        min: 20000,
        body: "Merci pour votre achat ! Votre facture est disponible dans votre espace client.",
      },
      { in: true, min: 19980, body: "C'est noté, merci !" },
    ],
  },
  {
    name: "Nadia Cherif",
    phone: "+33 6 90 51 27 43",
    type: "sms",
    flowId: "flow_notifications",
    unread: 0,
    lines: [
      {
        min: 28000,
        body: "Votre table est réservée ce soir à 20 h — répondez OUI pour confirmer.",
      },
      { in: true, min: 27990, body: "OUI" },
    ],
  },
  {
    phone: "+33 7 13 82 44 09",
    type: "sms",
    flowId: "flow_transactional",
    unread: 0,
    lines: [
      {
        min: 34000,
        body: "Votre abonnement se renouvelle le 1er septembre. Rien à faire de votre côté.",
      },
      { in: true, min: 33900, body: "STOP" },
    ],
  },
  {
    name: "Thomas Girard",
    phone: "+33 6 74 39 18 62",
    type: "mms",
    flowId: "flow_notifications",
    unread: 0,
    lines: [
      {
        min: 41000,
        body: "Votre bon de réduction est joint à ce message. Valable 30 jours.",
        image: "/mock/mms-coupon.svg",
      },
      { in: true, min: 40950, body: "Merci !" },
    ],
  },
  {
    name: "Inès Lambert",
    phone: "+33 7 55 07 93 21",
    type: "sms",
    flowId: "flow_notifications",
    unread: 0,
    lines: [
      {
        min: 50000,
        body: "Rappel : votre rendez-vous est demain à 9 h 30 au 12 rue des Lilas.",
      },
      { in: true, min: 49980, body: "C'est noté, merci !" },
    ],
  },
  {
    name: "Paul Ferrand",
    phone: "+33 6 28 66 41 70",
    type: "sms",
    flowId: "flow_transactional",
    unread: 0,
    lines: [
      {
        min: 58000,
        body: "Votre commande #48173 vient d'être expédiée. Suivi : quiivi.co/s/48173",
      },
      { in: true, min: 57900, body: "Parfait !" },
    ],
  },
  {
    name: "Amélie Roche",
    phone: "+33 7 96 33 12 58",
    type: "mms",
    flowId: "flow_notifications",
    unread: 0,
    lines: [
      {
        min: 66000,
        body: "Découvrez la nouvelle collection en images — disponible en boutique.",
        image: "/mock/mms-collection.svg",
      },
      { in: true, min: 65900, body: "Vous avez ça en 38 ?" },
      {
        min: 65890,
        body: "Oui, il nous en reste deux. Passez quand vous voulez.",
      },
    ],
  },
];

function buildMessages(thread: Thread, index: number): ConversationMessage[] {
  return thread.lines.map((line, i) => ({
    id: `cmsg_${index + 1}_${i + 1}`,
    direction: line.in ? "inbound" : "outbound",
    body: line.body,
    imageUrl: line.image,
    at: new Date(MOCK_NOW_MS - line.min * 60_000).toISOString(),
    status: line.in ? "received" : "delivered",
  }));
}

/** Fils triés du plus récent au plus ancien, comme dans le volet de gauche. */
export const conversations: Conversation[] = THREADS.map((thread, index) => ({
  id: `conv_${(index + 1).toString().padStart(4, "0")}`,
  name: thread.name,
  phone: thread.phone,
  type: thread.type,
  flowId: thread.flowId,
  unread: thread.unread,
  messages: buildMessages(thread, index),
}));

export function getConversation(id: string): Conversation | undefined {
  return conversations.find((conversation) => conversation.id === id);
}

export function lastMessage(conversation: Conversation): ConversationMessage {
  return conversation.messages[conversation.messages.length - 1];
}

/** Alimente le badge de la sidebar. */
export const unreadConversations = conversations.filter(
  (conversation) => conversation.unread > 0
).length;
