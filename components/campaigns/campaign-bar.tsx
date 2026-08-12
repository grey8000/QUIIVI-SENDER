import type { Dictionary, Locale } from "@/lib/i18n";
import type { CampaignTotals } from "@/lib/mock";
import { formatNumber } from "@/lib/utils";
import type { ProgressSegment } from "@/components/ui/progress-bar";
import { BATCH_COLORS } from "@/components/batches/batch-bar";

/**
 * Barre et légende d'une campagne. Les compteurs sont ceux de ses lots
 * additionnés, donc on réutilise exactement le code couleur de la page Lots
 * plutôt que d'en inventer un second.
 */
export function campaignSegments(totals: CampaignTotals): ProgressSegment[] {
  return [
    { key: "delivered", value: totals.delivered, className: BATCH_COLORS.delivered },
    { key: "sent", value: totals.sent, className: BATCH_COLORS.sent },
    { key: "failed", value: totals.failed, className: BATCH_COLORS.failed },
  ];
}

export function campaignLegend(
  totals: CampaignTotals,
  d: Dictionary,
  locale: Locale
) {
  const legend = d.dash.batches.legend;

  return [
    {
      key: "delivered",
      label: legend.delivered,
      value: formatNumber(totals.delivered, locale),
      className: BATCH_COLORS.delivered,
    },
    {
      key: "sent",
      label: legend.sent,
      value: formatNumber(totals.sent, locale),
      className: BATCH_COLORS.sent,
    },
    {
      key: "failed",
      label: legend.failed,
      value: formatNumber(totals.failed, locale),
      className: BATCH_COLORS.failed,
    },
    {
      key: "pending",
      label: legend.pending,
      value: formatNumber(totals.pending, locale),
      className: BATCH_COLORS.pending,
    },
  ];
}
