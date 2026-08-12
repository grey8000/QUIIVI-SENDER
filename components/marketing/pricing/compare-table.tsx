"use client";

import { Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";
import { cn } from "@/lib/utils";

/** "yes" et "no" deviennent des icônes ; toute autre valeur est rendue telle quelle. */
function Cell({ value, strong }: { value: string; strong?: boolean }) {
  if (value === "yes") {
    return <Check className="mx-auto size-4 text-emerald-600" />;
  }
  if (value === "no") {
    return <X className="mx-auto size-4 text-muted-foreground/40" />;
  }
  return (
    <span
      className={cn(
        "text-sm",
        strong ? "font-semibold text-foreground" : "text-muted-foreground"
      )}
    >
      {value}
    </span>
  );
}

export function CompareTable() {
  const { d } = useI18n();
  const c = d.pricingPage.compare;

  return (
    <Panel className="mt-3 py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={c.kicker}
        title={c.title1}
        titleAccent={c.titleAccent}
        subtitle={c.subtitle}
      />

      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[46rem] border-separate border-spacing-0">
          <thead>
            <tr>
              <th className="w-[28%] px-4 pb-4 text-left" />
              <th className="px-4 pb-4 text-center">
                <span className="text-[13px] font-medium text-muted-foreground">
                  {c.columns.standard}
                </span>
              </th>
              <th className="rounded-t-2xl bg-accent-soft px-4 pt-4 pb-4 text-center">
                <span className="text-[13px] font-semibold text-accent-deep">
                  {c.columns.premium}
                </span>
              </th>
              <th className="px-4 pb-4 text-center">
                <span className="text-[13px] font-medium text-muted-foreground">
                  {c.columns.mms}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((row, i) => (
              <tr key={row.label}>
                <td className="border-t border-border px-4 py-3.5 text-left text-sm font-medium text-foreground">
                  {row.label}
                </td>
                <td className="border-t border-border px-4 py-3.5 text-center">
                  <Cell value={row.standard} strong={i === 0} />
                </td>
                <td
                  className={cn(
                    "bg-accent-soft px-4 py-3.5 text-center",
                    i === c.rows.length - 1 && "rounded-b-2xl"
                  )}
                >
                  <Cell value={row.premium} strong={i === 0} />
                </td>
                <td className="border-t border-border px-4 py-3.5 text-center">
                  <Cell value={row.mms} strong={i === 0} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
