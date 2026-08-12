"use client";

import { Image as ImageIcon, MessageSquare } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { MessageRoute, MessageType } from "@/lib/types";
import { cn } from "@/lib/utils";

const chipBase =
  "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap";

export function TypeChip({
  type,
  className,
}: {
  type: MessageType;
  className?: string;
}) {
  const { d } = useI18n();
  const Icon = type === "mms" ? ImageIcon : MessageSquare;

  return (
    <span
      className={cn(
        chipBase,
        type === "mms"
          ? "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"
          : "bg-muted text-muted-foreground",
        className
      )}
    >
      <Icon className="size-3" />
      {d.dash.type[type]}
    </span>
  );
}

/** La premium est mise en avant ; la standard reste du texte discret. */
export function RouteChip({
  route,
  className,
}: {
  route: MessageRoute;
  className?: string;
}) {
  const { d } = useI18n();

  if (route === "standard") {
    return (
      <span className={cn("text-[12.5px] text-muted-foreground", className)}>
        {d.dash.route.standard}
      </span>
    );
  }

  return (
    <span className={cn(chipBase, "bg-accent-soft text-accent-deep", className)}>
      {d.dash.route.premium}
    </span>
  );
}
