"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  FileWarning,
  Gauge,
  PauseCircle,
  RotateCw,
  TriangleAlert,
} from "lucide-react";
import { useI18n, type Locale } from "@/lib/i18n";
import { deliveriesOf, getWebhook, successRate } from "@/lib/mock";
import { deliverySucceeded } from "@/lib/types";
import { cn, formatDate, formatNumber, formatRelative } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { StatCard } from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import {
  EventChip,
  StatusCode,
  useEventDescription,
} from "@/components/developers/webhook-bits";

/** Sous la seconde on garde les millisecondes : c'est l'ordre de grandeur utile. */
function formatDuration(ms: number, locale: Locale): string {
  if (ms < 1000) return `${formatNumber(ms, locale)} ms`;
  return `${formatNumber(Math.round(ms / 100) / 10, locale)} s`;
}

export function WebhookDetail({ id }: { id: string }) {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const w = d.dash.webhooks;
  const t = w.detail;
  const describe = useEventDescription();
  const webhook = getWebhook(id);

  const [active, setActive] = useState(webhook?.active ?? false);
  const [revealed, setRevealed] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!webhook) {
    return (
      <div className="mx-auto max-w-[80rem]">
        <Card>
          <EmptyState
            icon={FileWarning}
            title={t.notFoundTitle}
            body={t.notFoundBody}
            action={t.notFoundAction}
            actionHref="/webhooks"
          />
        </Card>
      </div>
    );
  }

  const deliveries = deliveriesOf(webhook.id);
  const failed = deliveries.filter(
    (delivery) => !deliverySucceeded(delivery)
  ).length;

  // Un timeout ne mesure pas la vitesse de l'endpoint mais notre patience :
  // il fausserait la moyenne, on ne compte que les réponses reçues.
  const answered = deliveries.filter((delivery) => delivery.statusCode > 0);
  const avgDuration =
    answered.length === 0
      ? 0
      : Math.round(
          answered.reduce((sum, delivery) => sum + delivery.durationMs, 0) /
            answered.length
        );

  function toggleActive(next: boolean) {
    setActive(next);
    toast({
      title: next ? w.enabled : w.disabled,
      description: w.toggleHint,
      variant: next ? "success" : "default",
    });
  }

  function resend() {
    toast({
      title: t.resendToast,
      description: t.resendToastHint,
      variant: "success",
    });
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/webhooks"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t.back}
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate font-mono text-lg font-semibold tracking-[-0.01em] text-foreground">
            {webhook.url}
          </h1>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            {webhook.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="text-[13px] text-muted-foreground">
            {active ? w.columns.state : w.paused}
          </span>
          <Switch checked={active} onChange={toggleActive} label={webhook.url} />
        </div>
      </div>

      {!active && (
        <Notice icon={PauseCircle} tone="warning" title={t.pausedTitle}>
          {t.pausedBody}
        </Notice>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Activity}
          label={t.stats.deliveries}
          value={formatNumber(deliveries.length, locale)}
          tone="accent"
        />
        <StatCard
          icon={Gauge}
          label={t.stats.success}
          value={`${successRate(webhook.id)} %`}
        />
        <StatCard
          icon={Gauge}
          label={t.stats.duration}
          value={formatDuration(avgDuration, locale)}
        />
        <StatCard
          icon={TriangleAlert}
          label={t.stats.failed}
          value={formatNumber(failed, locale)}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Card className="min-w-0 overflow-hidden">
          <CardHeader title={t.deliveries} subtitle={t.deliveriesHint} />

          <TableWrap>
            <Table minWidth="min-w-[34rem]">
              <THead>
                <TH>{t.columns.event}</TH>
                <TH>{t.columns.status}</TH>
                <TH align="right">{t.columns.duration}</TH>
                <TH align="right">{t.columns.attempts}</TH>
                <TH align="right">{t.columns.date}</TH>
              </THead>
              <TBody>
                {deliveries.map((delivery) => {
                  const open = expanded === delivery.id;

                  return [
                    <TR
                      key={delivery.id}
                      onClick={() => setExpanded(open ? null : delivery.id)}
                    >
                      <TD>
                        <span className="flex items-center gap-1.5">
                          {open ? (
                            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
                          )}
                          <EventChip event={delivery.event} />
                        </span>
                      </TD>
                      <TD>
                        <StatusCode code={delivery.statusCode} />
                      </TD>
                      <TD align="right" className="tabular-nums whitespace-nowrap">
                        {formatDuration(delivery.durationMs, locale)}
                      </TD>
                      <TD
                        align="right"
                        className={cn(
                          "tabular-nums",
                          delivery.attempts > 1
                            ? "text-amber-600 dark:text-amber-400"
                            : "text-muted-foreground"
                        )}
                      >
                        {delivery.attempts}
                      </TD>
                      <TD
                        align="right"
                        className="whitespace-nowrap text-muted-foreground"
                      >
                        {formatRelative(delivery.at, locale)}
                      </TD>
                    </TR>,

                    open ? (
                      <tr key={`${delivery.id}-detail`} className="bg-muted/30">
                        <td colSpan={5} className="px-5 py-4">
                          <div className="grid gap-3 lg:grid-cols-2">
                            <div className="min-w-0">
                              <p className="mb-1.5 text-[12px] font-medium text-muted-foreground">
                                {t.request}
                              </p>
                              <CodeBlock code={delivery.request} />
                            </div>
                            <div className="min-w-0">
                              <p className="mb-1.5 text-[12px] font-medium text-muted-foreground">
                                {t.response}
                              </p>
                              {delivery.response ? (
                                <CodeBlock code={delivery.response} />
                              ) : (
                                // Un timeout n'a pas de corps : afficher un bloc
                                // de code vide laisserait croire à une réponse.
                                <p className="rounded-xl border border-border bg-card px-4 py-3 text-[12.5px] text-muted-foreground">
                                  {t.noResponse}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-3 flex justify-end">
                            <Button variant="outline" size="sm" onClick={resend}>
                              <RotateCw className="size-3.5" />
                              {t.resend}
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ) : null,
                  ];
                })}
              </TBody>
            </Table>
          </TableWrap>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={t.config} />
            <div className="space-y-4 px-5 pb-5">
              <div>
                <p className="text-[12.5px] text-muted-foreground">
                  {t.createdAt}
                </p>
                <p className="mt-1 text-[13px] font-medium text-foreground">
                  {formatDate(webhook.createdAt, locale)}
                </p>
              </div>

              <div>
                <p className="text-[12.5px] text-muted-foreground">
                  {t.secret}
                </p>
                <div className="mt-1.5 flex items-center gap-1 rounded-lg border border-border bg-muted/50 py-1.5 pr-1.5 pl-3">
                  {/* Une fois révélé, le secret est coupé en plusieurs lignes :
                      tronqué, il resterait illisible — donc inutile à révéler. */}
                  <code
                    className={cn(
                      "min-w-0 flex-1 font-mono text-[12px] text-foreground",
                      revealed ? "break-all" : "truncate"
                    )}
                  >
                    {revealed
                      ? webhook.secret
                      : `${webhook.secret.slice(0, 6)}${"•".repeat(24)}`}
                  </code>
                  <button
                    type="button"
                    onClick={() => setRevealed(!revealed)}
                    aria-label={revealed ? t.hide : t.reveal}
                    className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {revealed ? (
                      <EyeOff className="size-3.5" />
                    ) : (
                      <Eye className="size-3.5" />
                    )}
                  </button>
                  <CopyButton value={webhook.secret} tone="light" />
                </div>
                <p className="mt-1.5 text-[12px] text-muted-foreground">
                  {t.secretHint}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title={t.events} />
            <div className="space-y-3 px-5 pb-5">
              {webhook.events.map((event) => (
                <div key={event}>
                  <EventChip event={event} />
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                    {describe(event)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
