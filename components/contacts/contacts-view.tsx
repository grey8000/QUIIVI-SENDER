"use client";

import { useMemo, useState } from "react";
import { Plus, SearchX, Upload } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { contactLists, contactStats, contacts, fullName } from "@/lib/mock";
import { formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { Tabs } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import { FilterBar, type FilterConfig } from "@/components/shared/filter-bar";
import { ContactTable } from "@/components/contacts/contact-table";
import { ImportModal } from "@/components/contacts/import-modal";
import { ListsPanel } from "@/components/contacts/lists-panel";

const PAGE_SIZE = 25;

interface Filters {
  list: string;
  status: string;
}

const EMPTY: Filters = { list: "", status: "" };

export function ContactsView() {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const c = d.dash.contacts;

  const [tab, setTab] = useState("contacts");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [page, setPage] = useState(1);
  const [importing, setImporting] = useState(false);

  // Tout changement de critère ramène en page 1 : sinon on peut atterrir sur
  // une page vide d'un jeu de résultats plus court.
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

  /** Depuis l'onglet Listes : on bascule sur les contacts, filtre appliqué. */
  function openList(listId: string) {
    setFilters({ ...EMPTY, list: listId });
    setSearch("");
    setPage(1);
    setTab("contacts");
  }

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const digits = needle.replace(/\D/g, "");

    return contacts.filter((contact) => {
      if (filters.list === "none" && contact.listIds.length > 0) return false;
      if (
        filters.list &&
        filters.list !== "none" &&
        !contact.listIds.includes(filters.list)
      ) {
        return false;
      }
      if (filters.status === "subscribed" && !contact.subscribed) return false;
      if (filters.status === "unsubscribed" && contact.subscribed) return false;

      if (!needle) return true;

      return (
        fullName(contact).toLowerCase().includes(needle) ||
        (contact.email ?? "").toLowerCase().includes(needle) ||
        (contact.city ?? "").toLowerCase().includes(needle) ||
        (digits.length > 0 && contact.phone.replace(/\D/g, "").includes(digits))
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
      id: "list",
      label: c.filters.list,
      value: filters.list,
      onChange: (value) => setFilter("list", value),
      options: [
        ...contactLists.map((list) => ({ value: list.id, label: list.name })),
        { value: "none", label: c.filters.noList },
      ],
    },
    {
      id: "status",
      label: c.filters.status,
      value: filters.status,
      onChange: (value) => setFilter("status", value),
      options: [
        { value: "subscribed", label: c.filters.subscribed },
        { value: "unsubscribed", label: c.filters.unsubscribed },
      ],
    },
  ];

  const resultLabel =
    filtered.length === 1
      ? c.filters.resultsOne
      : c.filters.results.replace("{n}", formatNumber(filtered.length, locale));

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={c.title} subtitle={c.subtitle}>
        <Button variant="outline" size="sm" onClick={() => setImporting(true)}>
          <Upload className="size-3.5" />
          {c.import}
        </Button>
        <Button
          size="sm"
          onClick={() =>
            toast({ title: c.newContact, description: c.lists.toastHint })
          }
        >
          <Plus className="size-3.5" />
          {c.newContact}
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <MiniStat
          label={c.stats.total}
          value={formatNumber(contactStats.total, locale)}
        />
        <MiniStat
          label={c.stats.subscribed}
          value={formatNumber(contactStats.subscribed, locale)}
        />
        <MiniStat
          label={c.stats.unsubscribed}
          value={formatNumber(contactStats.unsubscribed, locale)}
        />
        <MiniStat
          label={c.stats.lists}
          value={formatNumber(contactStats.lists, locale)}
        />
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-border p-3">
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              {
                value: "contacts",
                label: c.tabs.contacts,
                count: contactStats.total,
              },
              {
                value: "lists",
                label: c.tabs.lists,
                count: contactStats.lists,
              },
            ]}
          />
        </div>

        {tab === "contacts" ? (
          <>
            <FilterBar
              search={search}
              onSearchChange={updateSearch}
              searchPlaceholder={c.filters.search}
              filters={filterConfigs}
              onReset={reset}
              resultLabel={resultLabel}
            />

            {rows.length > 0 ? (
              <>
                <ContactTable rows={rows} />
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
                title={c.empty.title}
                body={c.empty.body}
                action={c.empty.action}
                onAction={reset}
              />
            )}
          </>
        ) : (
          <ListsPanel onOpenList={openList} />
        )}
      </Card>

      <ImportModal open={importing} onClose={() => setImporting(false)} />
    </div>
  );
}

/** Chiffre de tête : plus compact qu'une StatCard, il y en a quatre en ligne. */
function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3">
      <p className="text-[1.35rem] leading-none font-semibold tracking-[-0.03em] text-foreground">
        {value}
      </p>
      <p className="mt-1.5 text-[12.5px] text-muted-foreground">{label}</p>
    </div>
  );
}
