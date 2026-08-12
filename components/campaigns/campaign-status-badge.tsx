"use client";

import { useI18n } from "@/lib/i18n";
import type { CampaignStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Classes littérales : Tailwind ne génère pas les teintes construites. */
const toneClasses: Record<CampaignStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  scheduled:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
  sending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  completed:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  failed: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
};

const dotClasses: Record<CampaignStatus, string> = {
  draft: "bg-zinc-400 dark:bg-zinc-500",
  scheduled: "bg-violet-500",
  sending: "bg-amber-500",
  completed: "bg-emerald-500",
  failed: "bg-red-500",
};

export function CampaignStatusBadge({
  status,
  className,
}: {
  status: CampaignStatus;
  className?: string;
}) {
  const { d } = useI18n();

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        toneClasses[status],
        className
      )}
    >
      <span className="relative flex size-1.5">
        {/* Seul l'envoi en cours bouge encore : sa pastille pulse. */}
        {status === "sending" && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-500 opacity-75" />
        )}
        <span
          className={cn("relative size-1.5 rounded-full", dotClasses[status])}
        />
      </span>
      {d.dash.campaigns.status[status]}
    </span>
  );
}
