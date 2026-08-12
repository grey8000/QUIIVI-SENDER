"use client";

import { Check, FileSpreadsheet, Info, UploadCloud, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { contactLists, listSize } from "@/lib/mock";
import { cn, formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { Notice } from "@/components/ui/notice";
import { Tabs } from "@/components/ui/tabs";
import type {
  CampaignDraft,
  StepProps,
} from "@/components/campaigns/wizard/campaign-wizard";

/** Destinataires « détectés » dans le fichier importé. */
const FILE_RECIPIENTS = 1204;

export function audienceCount(draft: CampaignDraft): number {
  if (draft.audienceMode === "file") {
    return draft.fileImported ? FILE_RECIPIENTS : 0;
  }
  return draft.listIds.reduce((sum, listId) => sum + listSize(listId), 0);
}

export function AudienceStep({ draft, update }: StepProps) {
  const { d, locale } = useI18n();
  const t = d.dash.campaigns.wizard.audience;
  const count = audienceCount(draft);

  function toggleList(listId: string) {
    update((prev) => ({
      listIds: prev.listIds.includes(listId)
        ? prev.listIds.filter((id) => id !== listId)
        : [...prev.listIds, listId],
    }));
  }

  return (
    <Card>
      <CardHeader title={t.title} subtitle={t.hint} />

      <div className="space-y-5 px-5 pb-5">
        <Tabs
          value={draft.audienceMode}
          onChange={(value) =>
            update({ audienceMode: value as CampaignDraft["audienceMode"] })
          }
          items={[
            { value: "lists", label: t.modeLists },
            { value: "file", label: t.modeFile },
          ]}
        />

        {draft.audienceMode === "lists" ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {contactLists.map((list) => {
              const selected = draft.listIds.includes(list.id);

              return (
                <button
                  key={list.id}
                  type="button"
                  onClick={() => toggleList(list.id)}
                  className={cn(
                    "flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors",
                    selected
                      ? "border-accent bg-accent-soft/50 ring-1 ring-accent/30"
                      : "border-border hover:border-accent/40"
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={cn("size-2 shrink-0 rounded-full", list.color)} />
                      <span className="truncate text-[13.5px] font-medium text-foreground">
                        {list.name}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "grid size-4 shrink-0 place-items-center rounded border transition-colors",
                        selected
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border"
                      )}
                    >
                      {selected && <Check className="size-2.5" />}
                    </span>
                  </span>

                  <span className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
                    {list.description}
                  </span>

                  <span className="mt-3 flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <Users className="size-3.5" />
                    {formatNumber(listSize(list.id), locale)}
                  </span>
                </button>
              );
            })}
          </div>
        ) : draft.fileImported ? (
          <div className="flex items-center gap-3 rounded-xl border border-border p-4">
            <FileSpreadsheet className="size-5 shrink-0 text-accent" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-foreground">
                {t.fileName}
              </p>
              <p className="text-[12px] text-muted-foreground">{t.fileMeta}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => update({ fileImported: false })}
            >
              {t.fileReplace}
            </Button>
          </div>
        ) : (
          <FileDropzone
            icon={UploadCloud}
            title={t.dropTitle}
            hint={t.dropHint}
            onPick={() => update({ fileImported: true })}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3">
          <span className="text-[13px] font-medium text-foreground">
            {count === 0
              ? t.selectedNone
              : t.selected.replace("{n}", formatNumber(count, locale))}
          </span>
        </div>

        <Notice icon={Info} tone="neutral" title={t.unsubscribedNote} />
      </div>
    </Card>
  );
}
