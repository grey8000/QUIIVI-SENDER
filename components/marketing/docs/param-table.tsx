"use client";

import { useI18n } from "@/lib/i18n";

export interface ApiParam {
  name: string;
  type: string;
  /** "yes" marque le paramètre comme requis. */
  required: string;
  description: string;
}

export function ParamTable({ params }: { params: ApiParam[] }) {
  const { d } = useI18n();

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem]">
          <thead>
            <tr className="border-b border-border bg-surface">
              <th className="px-4 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                {d.docs.columns.parameter}
              </th>
              <th className="px-4 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                {d.docs.columns.type}
              </th>
              <th className="px-4 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                {d.docs.columns.description}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {params.map((param) => (
              <tr key={param.name}>
                <td className="px-4 py-3 align-top">
                  <code className="font-mono text-[13px] font-medium text-accent-deep">
                    {param.name}
                  </code>
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {param.type}
                  </span>
                  <span
                    className={
                      param.required === "yes"
                        ? "ml-2 font-mono text-[10px] tracking-wide text-accent"
                        : "ml-2 font-mono text-[10px] tracking-wide text-muted-foreground/60"
                    }
                  >
                    {param.required === "yes"
                      ? d.docs.required
                      : d.docs.optional}
                  </span>
                </td>
                <td className="px-4 py-3 align-top text-sm leading-relaxed text-muted-foreground">
                  {param.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
