"use client";

import { ChevronDown, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { SearchInput } from "@/components/ui/search-input";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  id: string;
  /** Sert aussi de libellé à l'option « tout », d'où l'absence d'option vide. */
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

function FilterSelect({ config }: { config: FilterConfig }) {
  const active = config.value !== "";

  return (
    <div className="relative">
      <select
        aria-label={config.label}
        value={config.value}
        onChange={(event) => config.onChange(event.target.value)}
        className={cn(
          "h-9 cursor-pointer appearance-none rounded-lg border py-0 pr-8 pl-3 text-[13px] transition-colors outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20",
          active
            ? "border-accent/40 bg-accent-soft font-medium text-accent-deep"
            : "border-input bg-card text-muted-foreground"
        )}
      >
        <option value="">{config.label}</option>
        {config.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className={cn(
          "pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2",
          active ? "text-accent-deep" : "text-muted-foreground"
        )}
      />
    </div>
  );
}

export function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder,
  filters,
  onReset,
  resultLabel,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  filters: FilterConfig[];
  onReset: () => void;
  resultLabel: string;
}) {
  const { d } = useI18n();
  const dirty =
    search !== "" || filters.some((filter) => filter.value !== "");

  return (
    <div className="flex flex-col gap-3 border-b border-border px-5 py-4">
      <SearchInput
        value={search}
        onChange={onSearchChange}
        placeholder={searchPlaceholder}
      />

      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <FilterSelect key={filter.id} config={filter} />
        ))}

        <div className="ml-auto flex items-center gap-3 pl-2">
          <p className="text-[12.5px] whitespace-nowrap text-muted-foreground">
            {resultLabel}
          </p>
          {dirty && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium whitespace-nowrap text-accent transition-colors hover:text-accent-hover"
            >
              <X className="size-3" />
              {d.dash.table.reset}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
