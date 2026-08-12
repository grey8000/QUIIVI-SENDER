"use client";

import { useI18n } from "@/lib/i18n";
import { countSegments } from "@/lib/sms";
import { unitPrice, type MessageRoute, type MessageType } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

/**
 * Compteur de segments : longueur facturée, encodage détecté et coût estimé.
 * Un MMS n'est jamais segmenté — il est facturé à l'unité.
 */
export function SegmentCounter({
  body,
  type,
  route = "standard",
  className,
}: {
  body: string;
  type: MessageType;
  route?: MessageRoute;
  className?: string;
}) {
  const { d, locale } = useI18n();
  const t = d.dash.compose;
  const { length, segments, maxPerSegment, encoding, remaining } =
    countSegments(body);

  const billed = type === "mms" ? 1 : Math.max(segments, 1);
  const cost = unitPrice(type, route) * billed;
  const used = maxPerSegment - remaining;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1.5", className)}>
      <span className="text-[12px] text-muted-foreground">
        <span className="font-medium text-foreground">{length}</span>
        {" / "}
        {maxPerSegment * Math.max(segments, 1)}
      </span>

      {type === "sms" ? (
        <span className="text-[12px] text-muted-foreground">
          {segments > 1
            ? t.segments.replace("{n}", String(segments))
            : t.segmentsOne}
        </span>
      ) : (
        <span className="text-[12px] text-muted-foreground">{t.mmsUnit}</span>
      )}

      <span className="font-mono text-[11.5px] text-muted-foreground">
        {encoding}
      </span>

      <span className="text-[12px] text-muted-foreground">
        {t.estimated}{" "}
        <span className="font-medium text-foreground">
          {formatCurrency(cost, locale, 3)}
        </span>
      </span>

      {/* Jauge du segment en cours : elle se vide à chaque nouveau segment. */}
      <span className="ml-auto flex h-1 w-24 overflow-hidden rounded-full bg-muted">
        <span
          className={cn(
            "h-full rounded-full transition-all",
            segments > 1 ? "bg-amber-500" : "bg-accent"
          )}
          style={{
            width: `${Math.min(100, (used / maxPerSegment) * 100)}%`,
          }}
        />
      </span>
    </div>
  );
}
