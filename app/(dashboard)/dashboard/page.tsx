"use client";

import { CheckCircle2, MessageSquare, Send, Wallet } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { account, overviewStats } from "@/lib/mock";
import { PRICING } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { SendsCard } from "@/components/dashboard/sends-card";
import { RecentMessagesCard } from "@/components/dashboard/recent-messages-card";
import { FlowsCard } from "@/components/dashboard/flows-card";
import { QuickActions } from "@/components/dashboard/quick-actions";

export default function DashboardPage() {
  const { d, locale } = useI18n();
  const o = d.dash.overview;
  const firstName = account.name.split(" ")[0];
  const smsLeft = Math.floor(account.balance / PRICING.smsStandard);

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader
        title={`${o.greeting} ${firstName}`}
        subtitle={o.subtitle}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Send}
          label={o.stats.sentToday}
          value={formatNumber(overviewStats.sentToday, locale)}
          hint={o.stats.sentTodayHint}
          delta={overviewStats.sentTodayDelta}
        />
        <StatCard
          icon={CheckCircle2}
          label={o.stats.deliveryRate}
          value={`${formatNumber(overviewStats.deliveryRate, locale)} %`}
          hint={o.stats.deliveryRateHint}
        />
        <StatCard
          icon={Wallet}
          tone="accent"
          label={o.stats.credits}
          value={formatCurrency(account.balance, locale)}
          hint={d.dash.credits.hint.replace("{n}", formatNumber(smsLeft, locale))}
        />
        <StatCard
          icon={MessageSquare}
          label={o.stats.received}
          value={formatNumber(overviewStats.received30d, locale)}
          hint={o.stats.receivedHint}
        />
      </div>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <SendsCard />
        <FlowsCard />
      </div>

      <RecentMessagesCard />

      <QuickActions />
    </div>
  );
}
