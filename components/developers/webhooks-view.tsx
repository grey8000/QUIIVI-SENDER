"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  CheckCircle2,
  Plus,
  TriangleAlert,
  Webhook,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { lastDelivery, webhookStats, webhooks } from "@/lib/mock";
import { formatRelative } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { EventChip, StatusCode } from "@/components/developers/webhook-bits";
import { WebhookCreateModal } from "@/components/developers/webhook-create-modal";

/** Au-delà de deux chips, la colonne déborde : le reste passe en « +n ». */
const VISIBLE_EVENTS = 2;

export function WebhooksView() {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const router = useRouter();
  const w = d.dash.webhooks;

  const [creating, setCreating] = useState(false);
  const [active, setActive] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(webhooks.map((hook) => [hook.id, hook.active]))
  );

  function toggle(id: string, next: boolean) {
    setActive((prev) => ({ ...prev, [id]: next }));
    toast({
      title: next ? w.enabled : w.disabled,
      description: w.toggleHint,
      variant: next ? "success" : "default",
    });
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={w.title} subtitle={w.subtitle}>
        <Button onClick={() => setCreating(true)}>
          <Plus className="size-4" />
          {w.new}
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Activity}
          label={w.stats.deliveries}
          value={String(webhookStats.deliveries)}
          tone="accent"
        />
        <StatCard
          icon={Webhook}
          label={w.stats.endpoints}
          value={String(webhookStats.endpoints)}
        />
        <StatCard
          icon={CheckCircle2}
          label={w.stats.active}
          value={String(webhookStats.active)}
        />
        <StatCard
          icon={TriangleAlert}
          label={w.stats.failed}
          value={String(webhookStats.failed)}
        />
      </div>

      <Card className="overflow-hidden">
        <TableWrap>
          <Table minWidth="min-w-[56rem]">
            <THead>
              <TH>{w.columns.endpoint}</TH>
              <TH>{w.columns.events}</TH>
              <TH>{w.columns.lastDelivery}</TH>
              <TH align="right">{w.columns.state}</TH>
            </THead>
            <TBody>
              {webhooks.map((hook) => {
                const last = lastDelivery(hook.id);
                const extra = hook.events.length - VISIBLE_EVENTS;

                return (
                  <TR
                    key={hook.id}
                    onClick={() => router.push(`/webhooks/${hook.id}`)}
                  >
                    <TD className="max-w-[22rem]">
                      <span className="block truncate font-mono text-[12.5px] font-medium">
                        {hook.url}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
                        {hook.description}
                      </span>
                    </TD>
                    <TD>
                      <span className="flex flex-wrap items-center gap-1">
                        {hook.events.slice(0, VISIBLE_EVENTS).map((event) => (
                          <EventChip key={event} event={event} />
                        ))}
                        {extra > 0 && (
                          <span className="text-[11.5px] text-muted-foreground">
                            {w.eventsCount.replace("{n}", String(extra))}
                          </span>
                        )}
                      </span>
                    </TD>
                    <TD>
                      {last ? (
                        <span className="flex items-center gap-2 whitespace-nowrap">
                          <StatusCode code={last.statusCode} />
                          <span className="text-[12.5px] text-muted-foreground">
                            {formatRelative(last.at, locale)}
                          </span>
                        </span>
                      ) : (
                        <span className="text-[12.5px] text-muted-foreground">
                          {w.never}
                        </span>
                      )}
                    </TD>
                    <TD align="right">
                      {/* L'interrupteur vit dans une ligne cliquable : sans ce
                          garde-fou, chaque bascule ouvrirait aussi le détail. */}
                      <span
                        className="inline-flex"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <Switch
                          checked={active[hook.id]}
                          onChange={(next) => toggle(hook.id, next)}
                          label={hook.url}
                        />
                      </span>
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </TableWrap>
      </Card>

      <WebhookCreateModal open={creating} onClose={() => setCreating(false)} />
    </div>
  );
}
