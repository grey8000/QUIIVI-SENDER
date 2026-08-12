"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { useMounted } from "@/lib/use-mounted";

export interface DonutSlice {
  key: string;
  value: number;
  color: string;
}

/**
 * Donut de répartition. La valeur centrale est posée en absolu plutôt qu'avec
 * un `<Label>` recharts : c'est du texte HTML, donc il suit la typo du thème.
 */
export function DonutChart({
  slices,
  centerValue,
  centerLabel,
  size = 176,
}: {
  slices: DonutSlice[];
  centerValue: string;
  centerLabel: string;
  size?: number;
}) {
  const mounted = useMounted();
  const data = slices.filter((slice) => slice.value > 0);

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {mounted && (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="key"
              innerRadius="68%"
              outerRadius="100%"
              paddingAngle={data.length > 1 ? 2 : 0}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              {data.map((slice) => (
                <Cell key={slice.key} fill={slice.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      )}

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-semibold tracking-tight text-foreground">
          {centerValue}
        </span>
        <span className="mt-0.5 text-[11.5px] text-muted-foreground">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}
