"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { statsForRange } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { SendsChart } from "@/components/charts/sends-chart";

const RANGES = [7, 30, 90] as const;
type Range = (typeof RANGES)[number];

export function SendsCard() {
  const { d } = useI18n();
  const [range, setRange] = useState<Range>(30);
  const chart = d.dash.overview.chart;
  const labels: Record<Range, string> = {
    7: chart.ranges.d7,
    30: chart.ranges.d30,
    90: chart.ranges.d90,
  };

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
            {chart.title}
          </h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {chart.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-0.5 rounded-lg bg-muted p-0.5">
          {RANGES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRange(value)}
              className={cn(
                "cursor-pointer rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                range === value
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {labels[value]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <span className="size-2 rounded-full bg-accent" />
          {chart.delivered}
        </span>
        <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <span className="size-2 rounded-full bg-red-500" />
          {chart.failed}
        </span>
      </div>

      <div className="mt-2">
        <SendsChart data={statsForRange(range)} />
      </div>
    </Card>
  );
}
