"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileWarning, Send, XCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  batchDeliveryRate,
  batchProgress,
  batchSample,
  batchStatus,
  getApiKey,
  getBatch,
  getFlow,
} from "@/lib/mock";
import { STATUS_HEX } from "@/components/ui/status-badge";
import { formatCurrency, formatDateTime, formatNumber } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ProgressBar, ProgressLegend } from "@/components/ui/progress-bar";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { DonutChart } from "@/components/charts/donut-chart";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";
import { batchLegend, batchSegments } from "@/components/batches/batch-bar";
import { BatchStatusBadge } from "@/components/batches/batch-status-badge";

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

export function BatchDetail({ id }: { id: string }) {
  const { d, locale } = useI18n();
  const b = d.dash.batches;
  const t = b.detail;
  const batch = getBatch(id);

  if (!batch) {
    return (
      <div className="mx-auto max-w-[80rem]">
        <Card>
          <EmptyState
            icon={FileWarning}
            title={t.notFoundTitle}
            body={t.notFoundBody}
            action={t.notFoundAction}
            actionHref="/batches"
          />
        </Card>
      </div>
    );
  }

  const flow = getFlow(batch.flowId);
  const apiKey = getApiKey(batch.apiKeyId);
  const sample = batchSample(batch.id);
  const progress = batchProgress(batch);
  const rate = batchDeliveryRate(batch);

  // Le donut reprend la palette des statuts de message : même code couleur
  // dans la barre, la légende et le camembert.
  const slices = [
    { key: "delivered", value: batch.delivered, color: STATUS_HEX.delivered },
    { key: "sent", value: batch.sent, color: STATUS_HEX.sent },
    { key: "failed", value: batch.failed, color: STATUS_HEX.failed },
    { key: "pending", value: batch.pending, color: STATUS_HEX.pending },
  ];

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/batches"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t.back}
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
          {batch.label}
        </h1>
        <BatchStatusBadge status={batchStatus(batch)} />
        <TypeChip type={batch.type} />
        <RouteChip route={batch.route} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Send}
          label={b.stats.sent}
          value={formatNumber(batch.total - batch.pending, locale)}
          hint={`${formatNumber(batch.total, locale)} · ${progress} %`}
        />
        <StatCard
          icon={CheckCircle2}
          label={b.legend.delivered}
          value={formatNumber(batch.delivered, locale)}
          hint={`${formatNumber(rate, locale)} % ${t.deliveryRate}`}
        />
        <StatCard
          icon={XCircle}
          label={b.legend.failed}
          value={formatNumber(batch.failed, locale)}
        />
        <StatCard
          icon={Send}
          label={b.columns.cost}
          value={formatCurrency(batch.cost, locale)}
          tone="accent"
        />
      </div>

      {/* `min-w-0` : la colonne implicite s'alignerait sinon sur le max-content
          de la sous-table et déborderait horizontalement sous `lg`. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={b.columns.progress} />
            <div className="px-5 pb-5">
              <ProgressBar segments={batchSegments(batch)} total={batch.total} />
              <ProgressLegend
                items={batchLegend(batch, d, locale)}
                className="mt-4"
              />
            </div>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader title={t.sample} subtitle={t.sampleHint} />
            <TableWrap>
              <Table minWidth="min-w-[32rem]">
                <THead>
                  <TH>{d.dash.messages.columns.recipient}</TH>
                  <TH>{d.dash.messages.columns.status}</TH>
                  <TH>{d.dash.messages.columns.message}</TH>
                  <TH align="right">{d.dash.messages.detail.fields.cost}</TH>
                </THead>
                <TBody>
                  {sample.map((message) => (
                    <TR key={message.id}>
                      <TD className="font-mono whitespace-nowrap">
                        {message.to}
                      </TD>
                      <TD>
                        <StatusBadge status={message.status} dot />
                      </TD>
                      <TD className="max-w-[13rem] truncate text-muted-foreground">
                        {message.body}
                      </TD>
                      <TD align="right" className="whitespace-nowrap">
                        {formatCurrency(message.cost, locale, 3)}
                      </TD>
                    </TR>
                  ))}
                </TBody>
              </Table>
            </TableWrap>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={t.breakdown} />
            <div className="px-5 pb-5">
              <DonutChart
                slices={slices}
                centerValue={`${formatNumber(rate, locale)} %`}
                centerLabel={t.deliveryRate}
              />
              <ProgressLegend
                items={batchLegend(batch, d, locale)}
                className="mt-5 justify-center"
              />
            </div>
          </Card>

          <Card>
            <CardHeader title={t.details} />
            <dl className="divide-y divide-border px-5 pb-4">
              <InfoRow label={t.fields.id}>
                <span className="font-mono">{batch.id}</span>
              </InfoRow>
              <InfoRow label={t.fields.source}>
                {b.source[batch.source]} · {batch.sourceLabel}
              </InfoRow>
              <InfoRow label={t.fields.type}>{d.dash.type[batch.type]}</InfoRow>
              <InfoRow label={t.fields.route}>
                {d.dash.route[batch.route]}
              </InfoRow>
              <InfoRow label={t.fields.flow}>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`size-1.5 rounded-full ${flow?.color ?? "bg-zinc-400"}`}
                  />
                  {flow?.name}
                </span>
              </InfoRow>
              <InfoRow label={t.fields.apiKey}>{apiKey?.name}</InfoRow>
              <InfoRow label={t.fields.total}>
                {formatNumber(batch.total, locale)}
              </InfoRow>
              <InfoRow label={t.fields.cost}>
                {formatCurrency(batch.cost, locale)}
              </InfoRow>
              <InfoRow label={t.fields.createdAt}>
                {formatDateTime(batch.createdAt, locale)}
              </InfoRow>
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}
