"use client";

import { useMemo, useState } from "react";
import { Plus, SearchX } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { templates } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SearchInput } from "@/components/ui/search-input";
import { Tabs } from "@/components/ui/tabs";
import { TemplateCard } from "@/components/templates/template-card";

export function TemplatesView() {
  const { d } = useI18n();
  const t = d.dash.templates;

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  const counts = useMemo(
    () => ({
      all: templates.length,
      sms: templates.filter((template) => template.type === "sms").length,
      mms: templates.filter((template) => template.type === "mms").length,
    }),
    []
  );

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();

    return templates.filter((template) => {
      if (type !== "all" && template.type !== type) return false;
      if (!needle) return true;

      return (
        template.name.toLowerCase().includes(needle) ||
        template.body.toLowerCase().includes(needle)
      );
    });
  }, [search, type]);

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={t.title} subtitle={t.subtitle}>
        <Button size="sm" href="/templates/new">
          <Plus className="size-3.5" />
          {t.new}
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder={t.search}
          className="sm:max-w-sm"
        />
        <Tabs
          value={type}
          onChange={setType}
          className="sm:ml-auto"
          items={[
            { value: "all", label: t.filterAll, count: counts.all },
            { value: "sms", label: d.dash.type.sms, count: counts.sms },
            { value: "mms", label: d.dash.type.mms, count: counts.mms },
          ]}
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={SearchX}
            title={t.empty.title}
            body={t.empty.body}
            action={t.empty.action}
            onAction={() => {
              setSearch("");
              setType("all");
            }}
          />
        </Card>
      )}
    </div>
  );
}
