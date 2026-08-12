import type { Contact, Message } from "@/lib/types";
import { MOCK_NOW_MS } from "@/lib/mock/clock";
import { seeded } from "@/lib/mock/random";
import { contactLists } from "@/lib/mock/contact-lists";
import { messages } from "@/lib/mock/messages";

const DAY = 86_400_000;

const FIRST_NAMES = [
  "Léa", "Marc", "Sofia", "Antoine", "Julie", "Hugo", "Camille", "Nadia",
  "Thomas", "Inès", "Paul", "Amélie", "Lucas", "Chloé", "Maxime", "Sarah",
  "Julien", "Manon", "Nicolas", "Émilie", "Adrien", "Clara", "Romain", "Alice",
  "Yanis", "Louise", "Mehdi", "Jeanne", "Victor", "Anaïs",
];

const LAST_NAMES = [
  "Fontaine", "Delaunay", "Benali", "Mercier", "Roussel", "Meyer", "Perrot",
  "Cherif", "Girard", "Lambert", "Ferrand", "Roche", "Vasseur", "Marchand",
  "Leclerc", "Bonnet", "Dupuis", "Guérin", "Fabre", "Noël", "Chevalier",
  "Barbier", "Renard", "Colin", "Dumas", "Gauthier", "Lopez", "Pires",
  "Sanchez", "Weber",
];

const CITIES = [
  "Paris", "Lyon", "Marseille", "Bordeaux", "Lille", "Nantes", "Toulouse",
  "Strasbourg", "Rennes", "Montpellier", "Nice", "Rouen",
];

const DOMAINS = ["gmail.com", "orange.fr", "outlook.fr", "free.fr", "icloud.com"];

/** Poids des listes : les gros segments reviennent plus souvent au tirage. */
const LIST_POOL = [
  "list_newsletter", "list_newsletter", "list_newsletter", "list_newsletter",
  "list_vip", "list_vip",
  "list_prospects", "list_prospects", "list_prospects",
  "list_cart", "list_cart",
  "list_lyon", "list_lyon",
  "list_beta",
];

const rng = seeded(51473);

/** Retire les accents pour composer une adresse e-mail plausible. */
function slug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

function phoneNumber(): string {
  const prefix = rng.pick(["6", "7"]);
  const groups = Array.from({ length: 4 }, () =>
    String(rng.int(0, 99)).padStart(2, "0")
  );
  return `+33 ${prefix} ${groups.join(" ")}`;
}

type Draft = Omit<Contact, "lastMessageAt">;

const drafts: Draft[] = Array.from({ length: 75 }, (_, index) => {
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[(index * 7 + 3) % LAST_NAMES.length];

  // 0 à 3 listes, sans doublon : un contact hors liste reste possible.
  const listIds = [
    ...new Set(
      Array.from({ length: rng.int(0, 3) }, () => rng.pick(LIST_POOL))
    ),
  ];

  return {
    id: `ctc_${(index + 1).toString().padStart(4, "0")}`,
    firstName,
    lastName,
    phone: phoneNumber(),
    email: rng.chance(0.86)
      ? `${slug(firstName)}.${slug(lastName)}@${rng.pick(DOMAINS)}`
      : undefined,
    city: rng.chance(0.9) ? rng.pick(CITIES) : undefined,
    listIds,
    subscribed: rng.chance(0.92),
    messagesSent: rng.int(0, 34),
    createdAt: new Date(MOCK_NOW_MS - rng.int(3, 400) * DAY).toISOString(),
  } satisfies Draft;
});

/**
 * Historique d'un contact : on réutilise des messages existants dont on
 * réécrit le destinataire. Le contenu, les statuts et les coûts restent donc
 * cohérents avec le reste de la maquette, sans dupliquer un générateur.
 */
const outbound = messages.filter(
  (message) => message.direction === "outbound" && message.status !== "scheduled"
);

function buildHistory(draft: Draft, index: number): Message[] {
  return Array.from({ length: Math.min(draft.messagesSent, 6) }, (_, i) => {
    const source = outbound[(index * 5 + i * 11) % outbound.length];
    return { ...source, id: `${draft.id}_${source.id}`, to: draft.phone };
  }).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

const histories = new Map<string, Message[]>();

export const contacts: Contact[] = drafts.map((draft, index) => {
  const history = buildHistory(draft, index);
  histories.set(draft.id, history);

  // La fiche doit rester cohérente avec l'historique affiché juste à côté :
  // la date d'ajout précède le plus ancien message, la dernière activité est
  // celle du plus récent.
  const oldest = history[history.length - 1]?.createdAt;
  const createdAt =
    oldest && Date.parse(oldest) < Date.parse(draft.createdAt)
      ? oldest
      : draft.createdAt;

  return { ...draft, createdAt, lastMessageAt: history[0]?.createdAt };
});

export function getContact(id: string): Contact | undefined {
  return contacts.find((contact) => contact.id === id);
}

export function fullName(contact: Contact): string {
  return `${contact.firstName} ${contact.lastName}`;
}

export function initialsOf(contact: Contact): string {
  return `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();
}

/** Effectifs par liste, calculés une fois depuis les contacts eux-mêmes. */
const sizes = new Map(
  contactLists.map((list) => [
    list.id,
    contacts.filter((contact) => contact.listIds.includes(list.id)).length,
  ])
);

export function listSize(listId: string): number {
  return sizes.get(listId) ?? 0;
}

export const contactStats = {
  total: contacts.length,
  subscribed: contacts.filter((contact) => contact.subscribed).length,
  unsubscribed: contacts.filter((contact) => !contact.subscribed).length,
  lists: contactLists.length,
};

export function contactMessages(contactId: string): Message[] {
  return histories.get(contactId) ?? [];
}
