"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, FileEdit, Megaphone, Plus, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  campaignProgress,
  campaignStats,
  campaignTotals,
  campaigns,
  getContactList,
} from "@/lib/mock";
import type { Campaign } from "@/lib/types";
import { formatNumber, formatRelative } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatCard } from "@/components/ui/stat-card";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";
import { CampaignStatusBadge } from "@/components/campaigns/campaign-status-badge";
import { campaignSegments } from "@/components/campaigns/campaign-bar";

/** 0 = en cours, 1 = à venir, 2 = tout le reste. */
function rank(campaign: Campaign): number {
  if (campaign.status === "sending") return 0;
  if (campaign.status === "scheduled") return 1;
  return 2;
}

/** Dernière date qui compte pour le tri : le départ, sinon la création. */
function activityMs(campaign: Campaign): number {
  return Date.parse(campaign.scheduledAt ?? campaign.createdAt);
}

export function CampaignsView() {
  const { d, locale } = useI18n();
  const router = useRouter();
  const c = d.dash.campaigns;
  const [filter, setFilter] = useState("all");

  const rows = useMemo(() => {
    const visible =
      filter === "all"
        ? campaigns
        : campaigns.filter((campaign) => campaign.status === filter);

    // L'envoi en cours d'abord, puis ce qui va partir (le plus proche en
    // premier), puis l'historique du plus récent au plus ancien.
    return [...visible].sort((left, right) => {
      if (rank(left) !== rank(right)) return rank(left) - rank(right);
      const a = activityMs(left);
      const b = activityMs(right);
      return rank(left) === 1 ? a - b : b - a;
    });
  }, [filter]);

  /** Audience lisible : les listes ciblées, ou l'origine de l'import. */
  function audienceOf(campaign: Campaign): string {
    if (campaign.audienceLabel) return campaign.audienceLabel;
    if (campaign.listIds.length === 0) return "—";
    if (campaign.listIds.length === 1) {
      return getContactList(campaign.listIds[0])?.name ?? c.audienceOneList;
    }
    return c.audienceLists.replace("{n}", String(campaign.listIds.length));
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={c.title} subtitle={c.subtitle}>
        <Button href="/campaigns/new">
          <Plus className="size-4" />
          {c.newCampaign}
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Send}
          label={c.stats.reached}
          value={formatNumber(campaignStats.reached, locale)}
        />
        <StatCard
          icon={Megaphone}
          label={c.stats.sending}
          value={formatNumber(campaignStats.sending, locale)}
          tone="accent"
        />
        <StatCard
          icon={CalendarClock}
          label={c.stats.scheduled}
          value={formatNumber(campaignStats.scheduled, locale)}
        />
        <StatCard
          icon={FileEdit}
          label={c.stats.drafts}
          value={formatNumber(campaignStats.drafts, locale)}
        />
      </div>

      <Card className="overflow-hidden">
        <div className="p-3">
          <Tabs
            value={filter}
            onChange={setFilter}
            items={[
              { value: "all", label: c.filters.all, count: campaigns.length },
              { value: "sending", label: c.filters.sending },
              { value: "scheduled", label: c.filters.scheduled },
              { value: "completed", label: c.filters.completed },
              { value: "draft", label: c.filters.draft },
              { value: "failed", label: c.filters.failed },
            ]}
            className="max-w-full overflow-x-auto"
          />
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title={c.emptyTitle}
            body={c.emptyBody}
            action={c.emptyAction}
            actionHref="/campaigns/new"
          />
        ) : (
          <TableWrap>
            <Table minWidth="min-w-[54rem]">
              <THead>
                <TH>{c.columns.campaign}</TH>
                <TH>{c.columns.status}</TH>
                <TH>{c.columns.type}</TH>
                <TH align="right">{c.columns.recipients}</TH>
                <TH>{c.columns.progress}</TH>
                <TH align="right">{c.columns.date}</TH>
              </THead>
              <TBody>
                {rows.map((campaign) => {
                  const totals = campaignTotals(campaign);
                  const progress = campaignProgress(campaign);
                  const started = totals.total > 0;

                  return (
                    <TR
                      key={campaign.id}
                      onClick={() => router.push(`/campaigns/${campaign.id}`)}
                    >
                      <TD className="max-w-[16rem]">
                        <span className="block truncate font-medium">
                          {campaign.name}
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
                          {audienceOf(campaign)}
                        </span>
                      </TD>
                      <TD>
                        <CampaignStatusBadge status={campaign.status} />
                      </TD>
                      <TD>
                        <span className="flex items-center gap-2">
                          <TypeChip type={campaign.type} />
                          <RouteChip route={campaign.route} />
                        </span>
                      </TD>
                      <TD align="right" className="tabular-nums">
                        {formatNumber(campaign.recipients, locale)}
                      </TD>
                      <TD className="w-[9rem]">
                        {started ? (
                          <>
                            <ProgressBar
                              segments={campaignSegments(totals)}
                              total={totals.total}
                              size="sm"
                            />
                            <span className="mt-1.5 block text-[11.5px] text-muted-foreground tabular-nums">
                              {progress} %
                            </span>
                          </>
                        ) : (
                          <span className="text-[12.5px] text-muted-foreground">
                            —
                          </span>
                        )}
                      </TD>
                      <TD
                        align="right"
                        className="whitespace-nowrap text-muted-foreground"
                      >
                        {campaign.scheduledAt
                          ? formatRelative(campaign.scheduledAt, locale)
                          : c.notScheduled}
                      </TD>
                    </TR>
                  );
                })}
              </TBody>
            </Table>
          </TableWrap>
        )}
      </Card>
    </div>
  );
}
