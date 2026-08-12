"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Layers, Send, XCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  batchProgress,
  batchStatus,
  batchTotals,
  batches,
  getApiKey,
  getFlow,
} from "@/lib/mock";
import type { Batch } from "@/lib/types";
import { formatCurrency, formatNumber, formatRelative } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatCard } from "@/components/ui/stat-card";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";
import { batchSegments } from "@/components/batches/batch-bar";
import { BatchStatusBadge } from "@/components/batches/batch-status-badge";

/** Un groupe de lignes ; `title` est nul quand on n'agrège pas. */
interface Group {
  key: string;
  title: string | null;
  rows: Batch[];
}

export function BatchesView() {
  const { d, locale } = useI18n();
  const router = useRouter();
  const b = d.dash.batches;
  const [groupBy, setGroupBy] = useState("all");

  const deliveryRate = useMemo(() => {
    const settled = batchTotals.delivered + batchTotals.failed;
    if (settled === 0) return 0;
    return Number(((batchTotals.delivered / settled) * 100).toFixed(1));
  }, []);

  const groups = useMemo<Group[]>(() => {
    if (groupBy === "all") {
      return [{ key: "all", title: null, rows: batches }];
    }

    const titleOf = (batch: Batch) => {
      if (groupBy === "flow") return getFlow(batch.flowId)?.name ?? batch.flowId;
      if (groupBy === "apiKey")
        return getApiKey(batch.apiKeyId)?.name ?? batch.apiKeyId;
      // Les lots déclenchés par un flux, l'API ou un envoi unitaire n'ont
      // aucune campagne : ils sont regroupés à part plutôt que masqués.
      return batch.source === "campaign" ? batch.sourceLabel : b.groupBy.other;
    };

    const buckets = new Map<string, Batch[]>();
    for (const batch of batches) {
      const title = titleOf(batch);
      const bucket = buckets.get(title);
      if (bucket) bucket.push(batch);
      else buckets.set(title, [batch]);
    }

    return [...buckets.entries()]
      .map(([title, rows]) => ({ key: title, title, rows }))
      // Les plus gros groupes d'abord, et le fourre-tout toujours en dernier.
      .sort((left, right) => {
        if (left.title === b.groupBy.other) return 1;
        if (right.title === b.groupBy.other) return -1;
        return right.rows.length - left.rows.length;
      });
  }, [groupBy, b.groupBy.other]);

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={b.title} subtitle={b.subtitle} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Send}
          label={b.stats.sent}
          value={formatNumber(batchTotals.sent, locale)}
        />
        <StatCard
          icon={CheckCircle2}
          label={b.stats.delivered}
          value={`${formatNumber(deliveryRate, locale)} %`}
        />
        <StatCard
          icon={XCircle}
          label={b.stats.failed}
          value={formatNumber(batchTotals.failed, locale)}
        />
        <StatCard
          icon={Layers}
          label={b.stats.running}
          value={formatNumber(batchTotals.running, locale)}
          tone="accent"
        />
      </div>

      <Card className="overflow-hidden">
        <div className="p-3">
          <Tabs
            value={groupBy}
            onChange={setGroupBy}
            items={[
              { value: "all", label: b.groupBy.all, count: batches.length },
              { value: "campaign", label: b.groupBy.campaign },
              { value: "flow", label: b.groupBy.flow },
              { value: "apiKey", label: b.groupBy.apiKey },
            ]}
          />
        </div>

        <TableWrap>
          <Table>
            <THead>
              <TH>{b.columns.batch}</TH>
              <TH>{b.columns.source}</TH>
              <TH>{b.columns.type}</TH>
              <TH className="w-[16rem]">{b.columns.progress}</TH>
              <TH align="right">{b.columns.cost}</TH>
              <TH align="right">{b.columns.date}</TH>
            </THead>

            <TBody>
              {groups.map((group) => (
                <BatchGroup key={group.key} group={group}>
                  {group.rows.map((batch) => {
                    const href = `/batches/${batch.id}`;
                    const progress = batchProgress(batch);

                    return (
                      <TR key={batch.id} onClick={() => router.push(href)}>
                        <TD>
                          <div className="flex items-center gap-2">
                            {/* Vrai lien pour le clavier ; le clic ligne est un
                                raccourci souris. */}
                            <Link
                              href={href}
                              onClick={(event) => event.stopPropagation()}
                              className="max-w-[15rem] truncate font-medium text-foreground transition-colors hover:text-accent"
                            >
                              {batch.label}
                            </Link>
                            <BatchStatusBadge status={batchStatus(batch)} />
                          </div>
                          <p className="mt-0.5 font-mono text-[11.5px] text-muted-foreground">
                            {batch.id}
                          </p>
                        </TD>

                        <TD>
                          <p className="text-[12.5px] text-muted-foreground">
                            {b.source[batch.source]}
                          </p>
                          <p className="max-w-[12rem] truncate text-[12.5px] font-medium text-foreground">
                            {batch.sourceLabel}
                          </p>
                        </TD>

                        <TD>
                          <div className="flex items-center gap-2">
                            <TypeChip type={batch.type} />
                            <RouteChip route={batch.route} />
                          </div>
                        </TD>

                        <TD>
                          <ProgressBar
                            segments={batchSegments(batch)}
                            total={batch.total}
                            size="sm"
                          />
                          <p className="mt-1.5 text-[11.5px] whitespace-nowrap text-muted-foreground">
                            {progress} % ·{" "}
                            {formatNumber(batch.total - batch.pending, locale)} /{" "}
                            {formatNumber(batch.total, locale)}
                          </p>
                        </TD>

                        <TD align="right" className="whitespace-nowrap">
                          {formatCurrency(batch.cost, locale)}
                        </TD>

                        <TD
                          align="right"
                          className="whitespace-nowrap text-muted-foreground"
                        >
                          {formatRelative(batch.createdAt, locale)}
                        </TD>
                      </TR>
                    );
                  })}
                </BatchGroup>
              ))}
            </TBody>
          </Table>
        </TableWrap>
      </Card>
    </div>
  );
}

/**
 * En-tête de groupe + ses lignes. Un `<tr>` pleine largeur ne peut pas être
 * enveloppé dans un `<div>`, d'où le fragment qui les rend côte à côte.
 */
function BatchGroup({
  group,
  children,
}: {
  group: Group;
  children: React.ReactNode;
}) {
  return (
    <>
      {group.title && (
        <tr className="bg-muted/40">
          <td
            colSpan={6}
            className="px-5 py-2 text-[11.5px] font-medium text-muted-foreground"
          >
            {group.title}
            <span className="ml-2 text-muted-foreground/70">
              {group.rows.length}
            </span>
          </td>
        </tr>
      )}
      {children}
    </>
  );
}
