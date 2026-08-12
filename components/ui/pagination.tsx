"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}) {
  const { d, locale } = useI18n();
  const p = d.dash.table;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  const buttonClasses =
    "inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-border bg-card px-2.5 text-[12.5px] font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-default disabled:opacity-40 disabled:hover:bg-card";

  return (
    <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3">
      <p className="text-[12.5px] text-muted-foreground">
        {p.range
          .replace("{from}", formatNumber(from, locale))
          .replace("{to}", formatNumber(to, locale))
          .replace("{total}", formatNumber(total, locale))}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className={buttonClasses}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="size-3.5" />
          <span className="hidden sm:inline">{p.previous}</span>
        </button>
        <span className="text-[12.5px] tabular-nums text-muted-foreground">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          className={buttonClasses}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span className="hidden sm:inline">{p.next}</span>
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
