import {
  SHORT_CODE,
  unitPrice,
  type Message,
  type MessageEvent,
  type MessageRoute,
  type MessageStatus,
  type MessageType,
} from "@/lib/types";
import { countSegments } from "@/lib/sms";
import { MOCK_NOW_MS } from "@/lib/mock/clock";
import { seeded } from "@/lib/mock/random";
import { apiKeys, flows } from "@/lib/mock/flows";

const MINUTE = 60_000;

/**
 * Contenus rattachés à leur flux : un code OTP ne part pas du flux marketing,
 * et une promo ne part pas du flux transactionnel. C'est ce qui rend crédibles
 * les recoupements de la liste (colonne Flux ↔ colonne Message).
 */
export const BODIES_BY_FLOW: Record<string, string[]> = {
  flow_transactional: [
    "Votre commande #48210 vient d'être expédiée. Suivi : quiivi.co/s/48210",
    "Merci pour votre achat ! Votre facture est disponible dans votre espace client.",
    "Votre colis est disponible en point relais jusqu'au 19 août.",
    "Votre abonnement se renouvelle le 1er septembre. Rien à faire de votre côté.",
  ],
  flow_marketing: [
    "-20 % sur toute la collection été jusqu'à dimanche avec le code SOLEIL20.",
    "Il reste 3 places pour l'atelier de samedi. Réservez : quiivi.co/atelier",
    "Les soldes privées ouvrent demain à 10 h. Votre accès : quiivi.co/vip",
  ],
  flow_notifications: [
    "Votre table est réservée ce soir à 20 h — répondez OUI pour confirmer.",
    "Rappel : votre rendez-vous est demain à 9 h 30 au 12 rue des Lilas.",
    "Nouvelle connexion détectée sur votre compte. Ce n'était pas vous ? Répondez STOP.",
  ],
  flow_otp: [
    "Votre code de vérification est 4291. Il expire dans 10 minutes.",
    "Code de connexion : 7734. Ne le partagez avec personne.",
    "Votre code à usage unique est 8150. Valable 5 minutes.",
  ],
};

const MMS_BODIES = [
  "Votre billet pour samedi est en pièce jointe. À présenter à l'entrée.",
  "Découvrez la nouvelle collection en images — disponible en boutique.",
  "Voici le plan d'accès à notre atelier du 24 août.",
  "Votre bon de réduction est joint à ce message. Valable 30 jours.",
];

const INBOUND_BODIES = [
  "OUI",
  "STOP",
  "Bonjour, je voudrais décaler mon rendez-vous à jeudi si c'est possible.",
  "C'est noté, merci !",
  "Vous êtes ouverts dimanche ?",
  "Je n'ai pas reçu le colis, pouvez-vous vérifier ?",
];

const MMS_IMAGES = [
  "/mock/mms-ticket.svg",
  "/mock/mms-collection.svg",
  "/mock/mms-map.svg",
  "/mock/mms-coupon.svg",
];

const FAILURE_REASONS = [
  "Numéro invalide",
  "Mobile éteint — message expiré",
  "Opérateur injoignable",
  "Numéro sur liste rouge",
];

const rng = seeded(20260812);

/**
 * Pondération du trafic par flux, cohérente avec les `sent30d` de `flows.ts`.
 * La route d'un message est celle de son flux : c'est ce qui garantit qu'un
 * message premium porte toujours le sender ID du flux, et jamais le short code.
 */
const FLOW_POOL = [
  "flow_transactional",
  "flow_transactional",
  "flow_transactional",
  "flow_transactional",
  "flow_notifications",
  "flow_notifications",
  "flow_marketing",
  "flow_marketing",
  "flow_otp",
];

/** Sous-ensemble tiré pour le MMS et l'entrant, qui ne vivent qu'en standard. */
const STANDARD_POOL = FLOW_POOL.filter(
  (id) => flows.find((flow) => flow.id === id)?.defaultRoute === "standard"
);

function phoneNumber(): string {
  const prefix = rng.pick(["6", "7"]);
  const groups = Array.from({ length: 4 }, () =>
    String(rng.int(0, 99)).padStart(2, "0")
  );
  return `+33 ${prefix} ${groups.join(" ")}`;
}

function buildEvents(
  status: MessageStatus,
  createdAtMs: number,
  failureReason?: string
): MessageEvent[] {
  const iso = (offsetMs: number) => new Date(createdAtMs + offsetMs).toISOString();

  if (status === "received") {
    return [{ status: "received", at: iso(0) }];
  }
  if (status === "scheduled") {
    return [{ status: "scheduled", at: iso(0) }];
  }

  const events: MessageEvent[] = [{ status: "pending", at: iso(0) }];
  if (status === "pending") return events;

  events.push({ status: "sent", at: iso(rng.int(2, 9) * 1000) });
  if (status === "sent") return events;

  if (status === "failed") {
    events.push({
      status: "failed",
      at: iso(rng.int(20, 240) * 1000),
      detail: failureReason,
    });
    return events;
  }

  events.push({ status: "delivered", at: iso(rng.int(10, 90) * 1000) });
  return events;
}

/**
 * Le statut dépend de l'âge du message : un envoi de la minute n'a pas encore
 * eu le temps d'être confirmé par l'opérateur, alors qu'un envoi de la veille
 * a forcément reçu son accusé — sauf échec.
 */
function pickStatus(
  direction: "outbound" | "inbound",
  ageMinutes: number
): MessageStatus {
  if (direction === "inbound") return "received";
  if (ageMinutes < 45) return rng.chance(0.55) ? "pending" : "sent";

  const roll = rng.next();
  if (ageMinutes < 240) {
    if (roll < 0.3) return "sent";
    if (roll < 0.92) return "delivered";
    return "failed";
  }
  if (roll < 0.86) return "delivered";
  if (roll < 0.95) return "failed";
  // Accusé de réception jamais remonté par l'opérateur : reste « envoyé ».
  return "sent";
}

/** Envois programmés, datés dans le futur et donc en tête de l'historique. */
const SCHEDULED_IN_MINUTES = [95, 21 * 60, 3 * 24 * 60];

function build(): Message[] {
  const list: Message[] = [];

  const stamps: { createdAtMs: number; scheduled: boolean }[] =
    SCHEDULED_IN_MINUTES.map((minutes) => ({
      createdAtMs: MOCK_NOW_MS + minutes * MINUTE,
      scheduled: true,
    }));

  // Les 14 premiers messages sont resserrés sur les dernières heures : c'est
  // l'activité en cours, celle qui porte les statuts « en cours » et « envoyé ».
  // Le reste s'étale ensuite sur le mois écoulé.
  let cursorMs = MOCK_NOW_MS - 3 * MINUTE;
  for (let i = 0; i < 139; i += 1) {
    stamps.push({ createdAtMs: cursorMs, scheduled: false });
    const step = i < 14 ? rng.int(2, 13) : rng.int(15, 660);
    cursorMs -= step * MINUTE;
  }

  for (const [i, stamp] of stamps.entries()) {
    // Les envois programmés sont des campagnes marketing : SMS sortant, sur le
    // flux premium qui porte le sender ID de la marque.
    const type: MessageType = stamp.scheduled
      ? "sms"
      : rng.chance(0.15)
        ? "mms"
        : "sms";
    const direction =
      !stamp.scheduled && rng.chance(0.12) ? "inbound" : "outbound";

    // Le MMS n'existe qu'en standard, et l'entrant ne remonte jamais du premium.
    const forceStandard = type === "mms" || direction === "inbound";
    const flowId = stamp.scheduled
      ? "flow_marketing"
      : rng.pick(forceStandard ? STANDARD_POOL : FLOW_POOL);
    const flow = flows.find((item) => item.id === flowId) ?? flows[0];
    const route: MessageRoute = flow.defaultRoute;
    const apiKey =
      apiKeys.find((key) => key.id === flow.apiKeyId) ?? apiKeys[0];

    const createdAtMs = stamp.createdAtMs;
    const status = stamp.scheduled
      ? "scheduled"
      : pickStatus(direction, (MOCK_NOW_MS - createdAtMs) / MINUTE);
    const failureReason =
      status === "failed" ? rng.pick(FAILURE_REASONS) : undefined;

    // `MMS_BODIES` et `MMS_IMAGES` sont parallèles : un seul index pour les
    // deux, sinon l'aperçu affiche un plan d'accès sous un texte de coupon.
    const mmsIndex = type === "mms" ? rng.int(0, MMS_BODIES.length - 1) : -1;

    const flowBodies =
      BODIES_BY_FLOW[flow.id] ?? BODIES_BY_FLOW.flow_transactional;

    const body = stamp.scheduled
      ? flowBodies[i % flowBodies.length]
      : direction === "inbound"
        ? rng.pick(INBOUND_BODIES)
        : type === "mms"
          ? MMS_BODIES[mmsIndex]
          : rng.pick(flowBodies);

    const { segments, encoding } = countSegments(body);
    const billedSegments = type === "mms" ? 1 : Math.max(segments, 1);
    const peer = phoneNumber();
    const senderId = route === "premium" ? flow.senderId : undefined;
    const brandSide = senderId ?? SHORT_CODE;

    list.push({
      id: `msg_${(i + 1).toString().padStart(4, "0")}`,
      direction,
      type,
      route,
      status,
      to: direction === "inbound" ? brandSide : peer,
      from: direction === "inbound" ? peer : brandSide,
      body,
      imageUrl: mmsIndex >= 0 ? MMS_IMAGES[mmsIndex] : undefined,
      segments: billedSegments,
      encoding,
      cost:
        direction === "inbound"
          ? 0
          : Number((unitPrice(type, route) * billedSegments).toFixed(3)),
      flowId: flow.id,
      apiKeyId: apiKey.id,
      createdAt: new Date(createdAtMs).toISOString(),
      failureReason,
      events: buildEvents(status, createdAtMs, failureReason),
    });
  }

  return list;
}

/** Historique complet, du plus récent au plus ancien. */
export const messages: Message[] = build();

export function getMessage(id: string): Message | undefined {
  return messages.find((message) => message.id === id);
}

/** Overview : ce qui vient de se passer, donc sans les envois encore à venir. */
export const recentMessages = messages
  .filter((message) => message.status !== "scheduled")
  .slice(0, 8);
