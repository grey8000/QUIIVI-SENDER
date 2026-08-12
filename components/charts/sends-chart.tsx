"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useI18n } from "@/lib/i18n";
import { useMounted } from "@/lib/use-mounted";
import type { DailyStat } from "@/lib/types";
import { formatDate, formatNumber } from "@/lib/utils";

const DELIVERED = "#783afb";
const FAILED = "#ef4444";

interface TooltipEntry {
  dataKey: string;
  value: number;
  color: string;
}

function ChartTooltip({
  active,
  payload,
  label,
  labels,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
  labels: { delivered: string; failed: string };
}) {
  const { locale } = useI18n();
  if (!active || !payload?.length || !label) return null;

  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-lg">
      <p className="text-[11px] text-muted-foreground">
        {formatDate(`${label}T12:00:00.000Z`, locale)}
      </p>
      <div className="mt-1.5 space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center gap-2">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-[12px] text-muted-foreground">
              {entry.dataKey === "delivered" ? labels.delivered : labels.failed}
            </span>
            <span className="ml-auto text-[12px] font-medium text-foreground">
              {formatNumber(entry.value, locale)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Recharts a besoin du DOM : on ne rend rien avant le montage côté client. */
export function SendsChart({ data }: { data: DailyStat[] }) {
  const { d, locale } = useI18n();
  const mounted = useMounted();

  if (!mounted) return <div className="h-64" />;

  const labels = {
    delivered: d.dash.overview.chart.delivered,
    failed: d.dash.overview.chart.failed,
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 4, right: 8, bottom: 0, left: -16 }}
        >
          <defs>
            <linearGradient id="fill-delivered" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={DELIVERED} stopOpacity={0.28} />
              <stop offset="100%" stopColor={DELIVERED} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="fill-failed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={FAILED} stopOpacity={0.25} />
              <stop offset="100%" stopColor={FAILED} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            minTickGap={28}
            tickFormatter={(value: string) =>
              new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
                day: "2-digit",
                month: "short",
                timeZone: "Europe/Paris",
              }).format(new Date(`${value}T12:00:00.000Z`))
            }
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={56}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          />
          <Tooltip
            cursor={{ stroke: "var(--border)" }}
            content={<ChartTooltip labels={labels} />}
          />
          <Area
            type="monotone"
            dataKey="delivered"
            stroke={DELIVERED}
            strokeWidth={2}
            fill="url(#fill-delivered)"
          />
          <Area
            type="monotone"
            dataKey="failed"
            stroke={FAILED}
            strokeWidth={2}
            fill="url(#fill-failed)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
