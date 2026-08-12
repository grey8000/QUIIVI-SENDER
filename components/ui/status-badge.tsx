"use client";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { MessageStatus } from "@/lib/types";

/**
 * Classes littérales : Tailwind ne peut pas générer `bg-${x}-50`, et les
 * couleurs de statut ne sont volontairement pas tokenisées.
 */
const toneClasses: Record<MessageStatus, string> = {
  delivered:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  sent: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  failed: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
  pending: "bg-zinc-100 text-zinc-600 dark:bg-white/10 dark:text-zinc-300",
  scheduled:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
  received:
    "bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-500/10 dark:text-fuchsia-300",
};

const dotClasses: Record<MessageStatus, string> = {
  delivered: "bg-emerald-500",
  sent: "bg-amber-500",
  failed: "bg-red-500",
  pending: "bg-zinc-400",
  scheduled: "bg-violet-500",
  received: "bg-fuchsia-500",
};

/** Couleurs équivalentes pour les remplissages SVG (recharts). */
export const STATUS_HEX: Record<MessageStatus, string> = {
  delivered: "#10b981",
  sent: "#f59e0b",
  failed: "#ef4444",
  pending: "#a1a1aa",
  scheduled: "#8b5cf6",
  received: "#d946ef",
};

export function StatusBadge({
  status,
  dot = false,
  className,
}: {
  status: MessageStatus;
  dot?: boolean;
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
      {dot && (
        <span className={cn("size-1.5 rounded-full", dotClasses[status])} />
      )}
      {d.dash.status[status]}
    </span>
  );
}
