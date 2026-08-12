"use client";

import { useI18n } from "@/lib/i18n";
import type { BatchStatus } from "@/lib/mock";
import { cn } from "@/lib/utils";

/** Classes littérales, comme pour les statuts de message. */
const toneClasses: Record<BatchStatus, string> = {
  scheduled:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
  sending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  completed:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
};

const dotClasses: Record<BatchStatus, string> = {
  scheduled: "bg-violet-500",
  sending: "bg-amber-500",
  completed: "bg-emerald-500",
};

export function BatchStatusBadge({
  status,
  className,
}: {
  status: BatchStatus;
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
        {/* L'envoi en cours pulse : c'est le seul statut qui bouge encore. */}
        {status === "sending" && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-500 opacity-75" />
        )}
        <span
          className={cn("relative size-1.5 rounded-full", dotClasses[status])}
        />
      </span>
      {d.dash.batches.status[status]}
    </span>
  );
}
