"use client";

import { useMemo, useState } from "react";
import { Download, SearchX } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { apiKeys, flows, messages, MOCK_NOW_MS } from "@/lib/mock";
import type { MessageStatus } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { useToast } from "@/components/ui/toast";
import { FilterBar, type FilterConfig } from "@/components/shared/filter-bar";
import { MessageTable } from "@/components/messages/message-table";

const PAGE_SIZE = 25;

const STATUSES: MessageStatus[] = [
  "delivered",
  "sent",
  "failed",
  "pending",
  "scheduled",
  "received",
];

const PERIOD_DAYS: Record<string, number> = { d1: 1, d7: 7, d30: 30 };

interface Filters {
  status: string;
  type: string;
  route: string;
  flow: string;
  apiKey: string;
  period: string;
}

const EMPTY: Filters = {
  status: "",
  type: "",
  route: "",
  flow: "",
  apiKey: "",
  period: "",
};

export function MessagesView() {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const m = d.dash.messages;

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [page, setPage] = useState(1);

  // Changer un filtre ramène toujours en page 1 : sans ça on peut atterrir
  // sur une page vide d'un jeu de résultats plus court.
  function setFilter(key: keyof Filters, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }

  function updateSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function reset() {
    setSearch("");
    setFilters(EMPTY);
    setPage(1);
  }

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const digits = needle.replace(/\D/g, "");
    const cutoff = filters.period
      ? MOCK_NOW_MS - PERIOD_DAYS[filters.period] * 86_400_000
      : null;

    return messages.filter((message) => {
      if (filters.status && message.status !== filters.status) return false;
      if (filters.type && message.type !== filters.type) return false;
      if (filters.route && message.route !== filters.route) return false;
      if (filters.flow && message.flowId !== filters.flow) return false;
      if (filters.apiKey && message.apiKeyId !== filters.apiKey) return false;
      if (cutoff !== null && Date.parse(message.createdAt) < cutoff) return false;

      if (!needle) return true;

      const phones = `${message.to}${message.from}`.replace(/\D/g, "");
      return (
        message.body.toLowerCase().includes(needle) ||
        message.id.toLowerCase().includes(needle) ||
        (digits.length > 0 && phones.includes(digits))
      );
    });
  }, [search, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const filterConfigs: FilterConfig[] = [
    {
      id: "status",
      label: m.filters.status,
      value: filters.status,
      onChange: (value) => setFilter("status", value),
      options: STATUSES.map((status) => ({
        value: status,
        label: d.dash.status[status],
      })),
    },
    {
      id: "type",
      label: m.filters.type,
      value: filters.type,
      onChange: (value) => setFilter("type", value),
      options: [
        { value: "sms", label: d.dash.type.sms },
        { value: "mms", label: d.dash.type.mms },
      ],
    },
    {
      id: "route",
      label: m.filters.route,
      value: filters.route,
      onChange: (value) => setFilter("route", value),
      options: [
        { value: "standard", label: d.dash.route.standard },
        { value: "premium", label: d.dash.route.premium },
      ],
    },
    {
      id: "flow",
      label: m.filters.flow,
      value: filters.flow,
      onChange: (value) => setFilter("flow", value),
      options: flows.map((flow) => ({ value: flow.id, label: flow.name })),
    },
    {
      id: "apiKey",
      label: m.filters.apiKey,
      value: filters.apiKey,
      onChange: (value) => setFilter("apiKey", value),
      options: apiKeys.map((key) => ({ value: key.id, label: key.name })),
    },
    {
      id: "period",
      label: m.filters.period,
      value: filters.period,
      onChange: (value) => setFilter("period", value),
      options: [
        { value: "d1", label: m.filters.periods.d1 },
        { value: "d7", label: m.filters.periods.d7 },
        { value: "d30", label: m.filters.periods.d30 },
      ],
    },
  ];

  const resultLabel =
    filtered.length === 1
      ? m.filters.resultsOne
      : m.filters.results.replace("{n}", formatNumber(filtered.length, locale));

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={m.title} subtitle={m.subtitle}>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toast({ title: m.exportToast, description: m.exportToastHint })
          }
        >
          <Download className="size-3.5" />
          {m.export}
        </Button>
      </PageHeader>

      <Card className="overflow-hidden">
        <FilterBar
          search={search}
          onSearchChange={updateSearch}
          searchPlaceholder={m.filters.search}
          filters={filterConfigs}
          onReset={reset}
          resultLabel={resultLabel}
        />

        {rows.length > 0 ? (
          <>
            <MessageTable rows={rows} />
            <Pagination
              page={currentPage}
              pageSize={PAGE_SIZE}
              total={filtered.length}
              onPageChange={setPage}
            />
          </>
        ) : (
          <EmptyState
            icon={SearchX}
            title={m.empty.title}
            body={m.empty.body}
            action={m.empty.action}
            onAction={reset}
          />
        )}
      </Card>
    </div>
  );
}
