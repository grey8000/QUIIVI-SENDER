"use client";

import { useI18n, type Dictionary } from "@/lib/i18n";
import type { WebhookEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

type DescriptionKey = keyof Dictionary["dash"]["webhooks"]["eventDescriptions"];

/** Les noms d'événements sont techniques ; seule leur explication se traduit. */
const DESCRIPTION_KEYS: Record<WebhookEvent, DescriptionKey> = {
  "message.sent": "sent",
  "message.delivered": "delivered",
  "message.failed": "failed",
  "message.received": "received",
  "campaign.completed": "campaign",
  "contact.subscribed": "subscribed",
};

export function useEventDescription() {
  const { d } = useI18n();
  return (event: WebhookEvent) =>
    d.dash.webhooks.eventDescriptions[DESCRIPTION_KEYS[event]];
}

export function EventChip({
  event,
  className,
}: {
  event: WebhookEvent;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] whitespace-nowrap text-muted-foreground",
        className
      )}
    >
      {event}
    </span>
  );
}

/**
 * Code de réponse HTTP. Le 0 n'est pas un code : c'est l'absence de réponse,
 * affichée comme un timeout.
 */
export function StatusCode({
  code,
  className,
}: {
  code: number;
  className?: string;
}) {
  const { d } = useI18n();

  const tone =
    code === 0
      ? "bg-muted text-muted-foreground"
      : code < 300
        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
        : code < 500
          ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
          : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 font-mono text-[11.5px] font-medium whitespace-nowrap",
        tone,
        className
      )}
    >
      {code === 0 ? d.dash.webhooks.detail.timeout : code}
    </span>
  );
}
