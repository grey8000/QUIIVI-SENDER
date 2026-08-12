"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  FileWarning,
  Layers,
  PencilLine,
  Send,
  XCircle,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  MOCK_NOW,
  batchProgress,
  batchStatus,
  campaignBatches,
  campaignDeliveryRate,
  campaignProgress,
  campaignTotals,
  getApiKey,
  getCampaign,
  getContactList,
  getFlow,
  getTemplate,
} from "@/lib/mock";
import { SHORT_CODE } from "@/lib/types";
import {
  formatCurrency,
  formatDateTime,
  formatNumber,
  formatRelative,
} from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { ProgressBar, ProgressLegend } from "@/components/ui/progress-bar";
import { StatCard } from "@/components/ui/stat-card";
import { STATUS_HEX } from "@/components/ui/status-badge";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { DonutChart } from "@/components/charts/donut-chart";
import { BatchStatusBadge } from "@/components/batches/batch-status-badge";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";
import { PhonePreview } from "@/components/shared/phone-preview";
import { fillVariables } from "@/components/shared/variable-highlight";
import { campaignLegend, campaignSegments } from "@/components/campaigns/campaign-bar";
import { CampaignStatusBadge } from "@/components/campaigns/campaign-status-badge";

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-[12.5px] text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right text-[12.5px] font-medium text-foreground">
        {children}
      </dd>
    </div>
  );
}

export function CampaignDetail({ id }: { id: string }) {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const c = d.dash.campaigns;
  const t = c.detail;
  const campaign = getCampaign(id);

  if (!campaign) {
    return (
      <div className="mx-auto max-w-[80rem]">
        <Card>
          <EmptyState
            icon={FileWarning}
            title={t.notFoundTitle}
            body={t.notFoundBody}
            action={t.notFoundAction}
            actionHref="/campaigns"
          />
        </Card>
      </div>
    );
  }

  const totals = campaignTotals(campaign);
  const batches = campaignBatches(campaign);
  const rate = campaignDeliveryRate(campaign);
  const progress = campaignProgress(campaign);
  const started = totals.total > 0;
  const flow = getFlow(campaign.flowId);
  // La clé n'est pas portée par la campagne : elle vient toujours du flux.
  const apiKey = flow ? getApiKey(flow.apiKeyId) : undefined;
  const template = campaign.templateId
    ? getTemplate(campaign.templateId)
    : undefined;
  const lists = campaign.listIds
    .map((listId) => getContactList(listId)?.name)
    .filter((name): name is string => Boolean(name));

  const slices = [
    { key: "delivered", value: totals.delivered, color: STATUS_HEX.delivered },
    { key: "sent", value: totals.sent, color: STATUS_HEX.sent },
    { key: "failed", value: totals.failed, color: STATUS_HEX.failed },
    { key: "pending", value: totals.pending, color: STATUS_HEX.pending },
  ];

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t.back}
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            {campaign.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <CampaignStatusBadge status={campaign.status} />
            <TypeChip type={campaign.type} />
            <RouteChip route={campaign.route} />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast({
                title: t.duplicateToast,
                description: t.duplicateToastHint,
              })
            }
          >
            <Copy className="size-3.5" />
            {t.duplicate}
          </Button>
          <Button variant="outline" size="sm" href="/campaigns/new">
            <PencilLine className="size-3.5" />
            {t.edit}
          </Button>
        </div>
      </div>

      {campaign.status === "failed" && campaign.failureReason && (
        <Notice icon={AlertTriangle} tone="danger" title={t.failureTitle}>
          {campaign.failureReason}
        </Notice>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Send}
          label={c.stats.reached}
          value={formatNumber(totals.total - totals.pending, locale)}
          // Tant que rien n'est parti, les sous-titres n'annoncent que des
          // zéros : on les retire plutôt que d'afficher « 0 % de livraison ».
          hint={
            started
              ? `${formatNumber(totals.total, locale)} · ${progress} %`
              : undefined
          }
        />
        <StatCard
          icon={CheckCircle2}
          label={d.dash.batches.legend.delivered}
          value={formatNumber(totals.delivered, locale)}
          hint={
            started ? `${formatNumber(rate, locale)} % ${t.deliveryRate}` : undefined
          }
        />
        <StatCard
          icon={XCircle}
          label={d.dash.batches.legend.failed}
          value={formatNumber(totals.failed, locale)}
        />
        <StatCard
          icon={Layers}
          label={t.fields.cost}
          value={formatCurrency(totals.cost, locale)}
          tone="accent"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          {started && (
            <Card>
              <CardHeader title={c.columns.progress} />
              <div className="px-5 pb-5">
                <ProgressBar
                  segments={campaignSegments(totals)}
                  total={totals.total}
                />
                <ProgressLegend
                  items={campaignLegend(totals, d, locale)}
                  className="mt-4"
                />
              </div>
            </Card>
          )}

          <Card className="overflow-hidden">
            <CardHeader title={t.batches} subtitle={t.batchesHint} />
            {batches.length === 0 ? (
              <EmptyState
                icon={Layers}
                title={t.noBatches}
                body={t.noBatchesBody}
              />
            ) : (
              <TableWrap>
                <Table minWidth="min-w-[34rem]">
                  <THead>
                    <TH>{d.dash.batches.columns.batch}</TH>
                    <TH>{c.columns.status}</TH>
                    <TH>{d.dash.batches.columns.progress}</TH>
                    <TH align="right">{d.dash.batches.columns.cost}</TH>
                  </THead>
                  <TBody>
                    {batches.map((batch) => (
                      <TR key={batch.id}>
                        <TD className="max-w-[14rem]">
                          <Link
                            href={`/batches/${batch.id}`}
                            className="block truncate font-medium transition-colors hover:text-accent"
                          >
                            {batch.label}
                          </Link>
                          <span className="mt-0.5 block text-[12px] text-muted-foreground">
                            {formatNumber(batch.total, locale)} ·{" "}
                            {formatRelative(batch.createdAt, locale)}
                          </span>
                        </TD>
                        <TD>
                          <BatchStatusBadge status={batchStatus(batch)} />
                        </TD>
                        <TD className="w-[8rem]">
                          <ProgressBar
                            segments={campaignSegments(batch)}
                            total={batch.total}
                            size="sm"
                          />
                          <span className="mt-1.5 block text-[11.5px] text-muted-foreground tabular-nums">
                            {batchProgress(batch)} %
                          </span>
                        </TD>
                        <TD align="right" className="whitespace-nowrap">
                          {formatCurrency(batch.cost, locale)}
                        </TD>
                      </TR>
                    ))}
                  </TBody>
                </Table>
              </TableWrap>
            )}
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          {started && (
            <Card>
              <CardHeader title={t.breakdown} />
              <div className="px-5 pb-5">
                <DonutChart
                  slices={slices}
                  centerValue={`${formatNumber(rate, locale)} %`}
                  centerLabel={t.deliveryRate}
                />
                <ProgressLegend
                  items={campaignLegend(totals, d, locale)}
                  className="mt-5 justify-center"
                />
              </div>
            </Card>
          )}

          <Card>
            <CardHeader title={t.message} />
            <div className="px-5 pb-6">
              <PhonePreview
                sender={campaign.senderId ?? SHORT_CODE}
                body={fillVariables(campaign.body)}
                imageUrl={campaign.imageUrl}
                at={campaign.scheduledAt ?? MOCK_NOW}
              />
            </div>
          </Card>

          <Card>
            <CardHeader title={t.recap} />
            <dl className="divide-y divide-border px-5 pb-4">
              <InfoRow label={t.fields.id}>
                <span className="font-mono">{campaign.id}</span>
              </InfoRow>
              <InfoRow label={t.fields.audience}>
                {campaign.audienceLabel ?? (lists.length > 0 ? lists.join(", ") : "—")}
              </InfoRow>
              <InfoRow label={t.fields.recipients}>
                {formatNumber(campaign.recipients, locale)}
              </InfoRow>
              <InfoRow label={t.fields.sender}>
                <span className="font-mono">
                  {campaign.senderId ?? SHORT_CODE}
                </span>
              </InfoRow>
              <InfoRow label={t.fields.flow}>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`size-1.5 rounded-full ${flow?.color ?? "bg-zinc-400"}`}
                  />
                  {flow?.name}
                </span>
              </InfoRow>
              <InfoRow label={d.dash.batches.detail.fields.apiKey}>
                {apiKey?.name ?? "—"}
              </InfoRow>
              {template && (
                <InfoRow label={t.fields.template}>
                  <Link
                    href={`/templates/${template.id}`}
                    className="transition-colors hover:text-accent"
                  >
                    {template.name}
                  </Link>
                </InfoRow>
              )}
              <InfoRow label={t.fields.createdAt}>
                {formatDateTime(campaign.createdAt, locale)}
              </InfoRow>
              <InfoRow label={t.fields.scheduledAt}>
                {campaign.scheduledAt
                  ? formatDateTime(campaign.scheduledAt, locale)
                  : c.notScheduled}
              </InfoRow>
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}
