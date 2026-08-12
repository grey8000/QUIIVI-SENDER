import type { Dictionary, Locale } from "@/lib/i18n";
import type { Batch } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import type { ProgressSegment } from "@/components/ui/progress-bar";

/**
 * Couleurs des compteurs d'un lot — les mêmes que les badges de statut.
 * `pending` n'est pas un segment : c'est le fond de la barre qui reste visible,
 * donc la pastille de légende reprend simplement la teinte de la piste.
 */
export const BATCH_COLORS = {
  delivered: "bg-emerald-500",
  sent: "bg-amber-500",
  failed: "bg-red-500",
  pending: "bg-zinc-300 dark:bg-white/20",
} as const;

export function batchSegments(batch: Batch): ProgressSegment[] {
  return [
    {
      key: "delivered",
      value: batch.delivered,
      className: BATCH_COLORS.delivered,
    },
    { key: "sent", value: batch.sent, className: BATCH_COLORS.sent },
    { key: "failed", value: batch.failed, className: BATCH_COLORS.failed },
  ];
}

export function batchLegend(batch: Batch, d: Dictionary, locale: Locale) {
  const legend = d.dash.batches.legend;

  return [
    {
      key: "delivered",
      label: legend.delivered,
      value: formatNumber(batch.delivered, locale),
      className: BATCH_COLORS.delivered,
    },
    {
      key: "sent",
      label: legend.sent,
      value: formatNumber(batch.sent, locale),
      className: BATCH_COLORS.sent,
    },
    {
      key: "failed",
      label: legend.failed,
      value: formatNumber(batch.failed, locale),
      className: BATCH_COLORS.failed,
    },
    {
      key: "pending",
      label: legend.pending,
      value: formatNumber(batch.pending, locale),
      className: BATCH_COLORS.pending,
    },
  ];
}
