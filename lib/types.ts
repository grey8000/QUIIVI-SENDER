/**
 * Entités de la maquette. Les règles métier de la plateforme sont encodées
 * ici et dans les helpers du bas de fichier :
 *  - SMS : routes standard + premium ; MMS : standard uniquement
 *  - Sender ID personnalisé réservé au premium (sinon short code 36180)
 *  - Réponses entrantes possibles en SMS standard et en MMS uniquement
 */

export type MessageType = "sms" | "mms";
export type MessageRoute = "standard" | "premium";
export type MessageDirection = "outbound" | "inbound";

export type MessageStatus =
  | "delivered"
  | "sent"
  | "failed"
  | "pending"
  | "scheduled"
  | "received";

export type Encoding = "GSM-7" | "UCS-2";

/** Short code mutualisé utilisé dès qu'aucun sender ID n'est autorisé. */
export const SHORT_CODE = "36180";

export interface MessageEvent {
  status: MessageStatus;
  at: string;
  detail?: string;
}

export interface Message {
  id: string;
  direction: MessageDirection;
  type: MessageType;
  route: MessageRoute;
  status: MessageStatus;
  to: string;
  from: string;
  body: string;
  imageUrl?: string;
  segments: number;
  encoding: Encoding;
  cost: number;
  flowId: string;
  apiKeyId: string;
  campaignId?: string;
  batchId?: string;
  createdAt: string;
  failureReason?: string;
  events: MessageEvent[];
}

/** Un message tel qu'il apparaît dans un fil de conversation. */
export interface ConversationMessage {
  id: string;
  direction: MessageDirection;
  body: string;
  imageUrl?: string;
  at: string;
  status: MessageStatus;
}

/**
 * Fil d'échanges avec un numéro. N'existe que sur du trafic où les réponses
 * remontent — donc jamais sur un flux premium (cf. `allowsReplies`).
 */
export interface Conversation {
  id: string;
  /** Absent quand le numéro n'est pas dans le carnet de contacts. */
  name?: string;
  phone: string;
  type: MessageType;
  flowId: string;
  unread: number;
  messages: ConversationMessage[];
}

export type BatchSource = "campaign" | "flow" | "api" | "unit";

/**
 * Lot d'envoi : tout ce qui part d'un même déclencheur. Les compteurs
 * s'additionnent toujours à `total`.
 */
export interface Batch {
  id: string;
  label: string;
  source: BatchSource;
  /** Nom de la campagne, du flux ou de la clé à l'origine du lot. */
  sourceLabel: string;
  type: MessageType;
  route: MessageRoute;
  flowId: string;
  apiKeyId: string;
  total: number;
  delivered: number;
  sent: number;
  failed: number;
  pending: number;
  cost: number;
  createdAt: string;
}

/** Liste de diffusion. Le nombre de membres se déduit des contacts. */
export interface ContactList {
  id: string;
  name: string;
  description: string;
  /** Classe littérale pour la pastille de couleur. */
  color: string;
  createdAt: string;
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  city?: string;
  listIds: string[];
  /** Un désabonné reste dans le carnet mais sort de tous les envois. */
  subscribed: boolean;
  messagesSent: number;
  createdAt: string;
  lastMessageAt?: string;
}

/**
 * Modèle de message réutilisable. Les variables sont extraites du corps à la
 * construction ; un MMS reste standard (cf. `allowsPremium`).
 */
export interface Template {
  id: string;
  name: string;
  type: MessageType;
  body: string;
  imageUrl?: string;
  variables: string[];
  usageCount: number;
  updatedAt: string;
}

/** Motif des variables d'un template : `{{firstName}}`. */
export const VARIABLE_PATTERN = /\{\{(\w+)\}\}/g;

export function extractVariables(body: string): string[] {
  return [...new Set([...body.matchAll(VARIABLE_PATTERN)].map((m) => m[1]))];
}

export type CampaignStatus =
  | "draft"
  | "scheduled"
  | "sending"
  | "completed"
  | "failed";

/**
 * Envoi de masse préparé dans l'assistant. Les compteurs ne sont pas stockés
 * ici : ils se déduisent des lots produits par la campagne, ce qui évite deux
 * sources de vérité qui finiraient par diverger.
 */
export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  type: MessageType;
  route: MessageRoute;
  flowId: string;
  /** Renseigné uniquement en premium (cf. `allowsSenderId`). */
  senderId?: string;
  /** Listes ciblées ; vide quand la campagne part d'un import de fichier. */
  listIds: string[];
  /** Origine du ciblage, affichée telle quelle dans le récapitulatif. */
  audienceLabel?: string;
  recipients: number;
  templateId?: string;
  body: string;
  imageUrl?: string;
  createdAt: string;
  /** Départ prévu ou effectif ; absent tant que la campagne est un brouillon. */
  scheduledAt?: string;
  /** Renseigné quand le statut est `failed`. */
  failureReason?: string;
}

export interface Flow {
  id: string;
  name: string;
  color: string;
  apiKeyId: string;
  defaultRoute: MessageRoute;
  senderId?: string;
  sent30d: number;
  deliveryRate: number;
}

export type ApiKeyPermission = "full" | "sending" | "readonly";

export interface ApiKey {
  id: string;
  name: string;
  masked: string;
  permission: ApiKeyPermission;
  createdAt: string;
  lastUsedAt?: string;
}

/** Les six événements poussés par la plateforme (cf. docs publiques). */
export const WEBHOOK_EVENTS = [
  "message.sent",
  "message.delivered",
  "message.failed",
  "message.received",
  "campaign.completed",
  "contact.subscribed",
] as const;

export type WebhookEvent = (typeof WEBHOOK_EVENTS)[number];

export interface Webhook {
  id: string;
  url: string;
  description: string;
  events: WebhookEvent[];
  /** Un endpoint désactivé reste listé mais ne reçoit plus rien. */
  active: boolean;
  /** Secret de signature HMAC, révélé à la demande sur la page de détail. */
  secret: string;
  createdAt: string;
}

/**
 * Tentative de livraison d'un webhook. `statusCode` vaut 0 quand l'endpoint
 * n'a jamais répondu : c'est un timeout, pas une réponse HTTP.
 */
export interface WebhookDelivery {
  id: string;
  webhookId: string;
  event: WebhookEvent;
  statusCode: number;
  durationMs: number;
  attempts: number;
  at: string;
  request: string;
  response: string;
}

export function deliverySucceeded(delivery: WebhookDelivery): boolean {
  return delivery.statusCode >= 200 && delivery.statusCode < 300;
}

export interface DailyStat {
  date: string;
  delivered: number;
  failed: number;
  received: number;
}

export type TeamRole = "owner" | "admin" | "member";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: TeamRole;
  /** Un invité a reçu son e-mail mais n'a jamais ouvert de session. */
  status: "active" | "invited";
  /** Absent tant que l'invitation n'est pas acceptée. */
  lastActiveAt?: string;
  joinedAt: string;
}

export interface Invoice {
  id: string;
  number: string;
  amount: number;
  status: "paid" | "pending";
  issuedAt: string;
}

export interface Account {
  name: string;
  email: string;
  company: string;
  initials: string;
  balance: number;
  role: "owner" | "admin" | "member";
}

/** Tarifs unitaires de la maquette, en euros. */
export const PRICING = {
  smsStandard: 0.045,
  smsPremium: 0.085,
  mms: 0.12,
} as const;

export function unitPrice(type: MessageType, route: MessageRoute): number {
  if (type === "mms") return PRICING.mms;
  return route === "premium" ? PRICING.smsPremium : PRICING.smsStandard;
}

/** Le MMS n'existe que sur la route standard. */
export function allowsPremium(type: MessageType): boolean {
  return type === "sms";
}

/** Un sender ID personnalisé n'est possible que sur la route premium. */
export function allowsSenderId(route: MessageRoute): boolean {
  return route === "premium";
}

/** Les réponses entrantes n'arrivent jamais sur du SMS premium. */
export function allowsReplies(type: MessageType, route: MessageRoute): boolean {
  return type === "mms" || route === "standard";
}
