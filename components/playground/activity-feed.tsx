"use client";

import { Radio } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { MessageRoute, MessageStatus, MessageType } from "@/lib/types";
import { formatPhone, formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";

export interface FeedEntry {
  id: string;
  to: string;
  type: MessageType;
  route: MessageRoute;
  status: MessageStatus;
  at: string;
}

export function ActivityFeed({
  entries,
  onClear,
}: {
  entries: FeedEntry[];
  onClear: () => void;
}) {
  const { d, locale } = useI18n();
  const t = d.dash.playground.activity;

  return (
    <Card className="overflow-hidden">
      <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
            {t.title}
          </h2>
          <p className="mt-1 text-[13px] text-muted-foreground">{t.hint}</p>
        </div>
        {entries.length > 0 && (
          <Button variant="ghost" size="sm" onClick={onClear}>
            {t.clear}
          </Button>
        )}
      </div>

      {entries.length === 0 ? (
        <EmptyState
          icon={Radio}
          title={t.emptyTitle}
          body={t.emptyBody}
          className="py-12"
        />
      ) : (
        <ul className="divide-y divide-border border-t border-border">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5"
            >
              <div className="min-w-0">
                <p className="truncate font-mono text-[13px] text-foreground">
                  {formatPhone(entry.to)}
                </p>
                <p className="mt-0.5 flex items-center gap-2">
                  <span className="font-mono text-[11.5px] text-muted-foreground">
                    {entry.id}
                  </span>
                  <TypeChip type={entry.type} />
                  <RouteChip route={entry.route} />
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <StatusBadge status={entry.status} dot />
                <span className="text-[12px] text-muted-foreground tabular-nums">
                  {formatTime(entry.at, locale)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
