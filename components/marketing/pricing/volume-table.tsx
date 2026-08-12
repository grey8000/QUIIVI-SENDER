"use client";

import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";

export function VolumeTable() {
  const { d } = useI18n();
  const v = d.pricingPage.volume;

  return (
    <Panel id="volume" className="mt-3 py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={v.kicker}
        title={v.title1}
        titleAccent={v.titleAccent}
        subtitle={v.subtitle}
      />

      <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem]">
            <thead>
              <tr className="border-b border-border">
                {[
                  v.columns.volume,
                  v.columns.standard,
                  v.columns.premium,
                  v.columns.mms,
                ].map((col, i) => (
                  <th
                    key={col}
                    className={`px-6 py-4 text-[13px] font-medium text-muted-foreground ${
                      i === 0 ? "text-left" : "text-right"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {v.rows.map((row) => (
                <tr key={row.volume}>
                  <td className="px-6 py-4 font-mono text-[13px] text-foreground">
                    {row.volume}
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-muted-foreground">
                    {row.standard}
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-accent-deep">
                    {row.premium}
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-muted-foreground">
                    {row.mms}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Panel>
  );
}
