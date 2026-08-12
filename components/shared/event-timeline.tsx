"use client";

import { useI18n } from "@/lib/i18n";
import type { MessageEvent } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";

const dotClasses: Record<string, string> = {
  delivered: "bg-emerald-500",
  sent: "bg-amber-500",
  failed: "bg-red-500",
  pending: "bg-zinc-400",
  scheduled: "bg-violet-500",
  received: "bg-fuchsia-500",
};

export function EventTimeline({ events }: { events: MessageEvent[] }) {
  const { d, locale } = useI18n();

  return (
    <ol className="relative px-5 pb-5">
      {events.map((event, index) => {
        const last = index === events.length - 1;
        return (
          <li key={`${event.status}-${event.at}`} className="relative flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "mt-1 size-2.5 shrink-0 rounded-full ring-4 ring-card",
                  dotClasses[event.status]
                )}
              />
              {!last && <span className="w-px flex-1 bg-border" />}
            </div>

            <div className={cn("min-w-0", last ? "pb-0" : "pb-5")}>
              <p className="text-[13.5px] font-medium text-foreground">
                {d.dash.status[event.status]}
              </p>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">
                {formatDateTime(event.at, locale)}
              </p>
              {event.detail && (
                <p className="mt-1.5 inline-flex rounded-md bg-red-50 px-2 py-1 text-[12px] text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  {event.detail}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
