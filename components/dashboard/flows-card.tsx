"use client";

import { useI18n } from "@/lib/i18n";
import { flows } from "@/lib/mock";
import { formatNumber } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";

export function FlowsCard() {
  const { d, locale } = useI18n();
  const f = d.dash.overview.flows;

  return (
    <Card>
      <CardHeader title={f.title} action={f.manage} actionHref="/flows" />

      <ul className="divide-y divide-border border-t border-border">
        {flows.map((flow) => (
          <li key={flow.id} className="flex items-center gap-3 px-5 py-3.5">
            <span className={`size-2 shrink-0 rounded-full ${flow.color}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-foreground">
                {flow.name}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {d.dash.route[flow.defaultRoute]} ·{" "}
                {flow.senderId ?? f.senderShort}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[13px] font-medium text-foreground">
                {formatNumber(flow.sent30d, locale)}
              </p>
              <p className="text-[11px] text-muted-foreground">{f.sentLabel}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
