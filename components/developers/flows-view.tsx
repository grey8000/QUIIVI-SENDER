"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Send, Sparkles, Waypoints } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { flowStats, flows, getApiKey } from "@/lib/mock";
import { SHORT_CODE } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { RouteChip } from "@/components/shared/message-chips";
import { FlowCreateModal } from "@/components/developers/flow-create-modal";

/** Au-delà de 99 % la livraison est excellente ; sous 98 % elle se remarque. */
function rateClass(rate: number): string {
  if (rate >= 99) return "text-emerald-600 dark:text-emerald-400";
  if (rate >= 98) return "text-foreground";
  return "text-amber-600 dark:text-amber-400";
}

export function FlowsView() {
  const { d, locale } = useI18n();
  const f = d.dash.flows;
  const [creating, setCreating] = useState(false);

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={f.title} subtitle={f.subtitle}>
        <Button onClick={() => setCreating(true)}>
          <Plus className="size-4" />
          {f.new}
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Send}
          label={f.stats.sent}
          value={formatNumber(flowStats.sent30d, locale)}
          hint={f.stats.sentHint}
          tone="accent"
        />
        <StatCard
          icon={Waypoints}
          label={f.stats.flows}
          value={formatNumber(flowStats.count, locale)}
        />
        <StatCard
          icon={CheckCircle2}
          label={f.stats.rate}
          value={`${flowStats.deliveryRate} %`}
          hint={f.stats.rateHint}
        />
        <StatCard
          icon={Sparkles}
          label={f.stats.premium}
          value={formatNumber(flowStats.premium, locale)}
          hint={f.stats.premiumHint}
        />
      </div>

      <Card className="overflow-hidden">
        <TableWrap>
          <Table minWidth="min-w-[56rem]">
            <THead>
              <TH>{f.columns.flow}</TH>
              <TH>{f.columns.apiKey}</TH>
              <TH>{f.columns.route}</TH>
              <TH>{f.columns.sender}</TH>
              <TH align="right">{f.columns.sent}</TH>
              <TH align="right">{f.columns.rate}</TH>
            </THead>
            <TBody>
              {flows.map((flow) => {
                const key = getApiKey(flow.apiKeyId);

                return (
                  <TR key={flow.id}>
                    <TD>
                      <span className="flex items-center gap-2.5">
                        <span
                          className={cn("size-2 shrink-0 rounded-full", flow.color)}
                        />
                        <span className="font-medium">{flow.name}</span>
                      </span>
                    </TD>
                    <TD>
                      <span className="block text-[12.5px] text-muted-foreground">
                        {key?.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[12px] text-muted-foreground">
                        {key?.masked}
                      </span>
                    </TD>
                    <TD>
                      <RouteChip route={flow.defaultRoute} />
                    </TD>
                    <TD>
                      {flow.senderId ? (
                        <span className="font-mono text-[12.5px]">
                          {flow.senderId}
                        </span>
                      ) : (
                        // Sans sender ID, l'expéditeur n'est pas « vide » :
                        // c'est le short code mutualisé.
                        <span className="text-[12.5px] text-muted-foreground">
                          {f.shortCode.replace("{code}", SHORT_CODE)}
                        </span>
                      )}
                    </TD>
                    <TD align="right" className="tabular-nums">
                      {formatNumber(flow.sent30d, locale)}
                    </TD>
                    <TD
                      align="right"
                      className={cn(
                        "font-medium tabular-nums",
                        rateClass(flow.deliveryRate)
                      )}
                    >
                      {flow.deliveryRate} %
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </TableWrap>
      </Card>

      <FlowCreateModal open={creating} onClose={() => setCreating(false)} />
    </div>
  );
}
