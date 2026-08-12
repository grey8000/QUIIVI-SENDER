"use client";

import Image from "next/image";
import Link from "next/link";
import { Copy, Pencil } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Template } from "@/lib/types";
import { formatNumber, formatRelative } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { TypeChip } from "@/components/shared/message-chips";
import { VariableHighlight } from "@/components/shared/variable-highlight";

export function TemplateCard({ template }: { template: Template }) {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const t = d.dash.templates;
  const href = `/templates/${template.id}`;

  const variableLabel =
    template.variables.length === 0
      ? t.noVariable
      : template.variables.length === 1
        ? t.variablesOne
        : t.variables.replace("{n}", String(template.variables.length));

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent/40">
      {template.imageUrl && (
        <Link href={href} className="block border-b border-border bg-muted/40">
          <Image
            src={template.imageUrl}
            alt=""
            width={480}
            height={320}
            className="h-28 w-full object-cover"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={href}
            className="min-w-0 text-[14px] font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            {template.name}
          </Link>
          <TypeChip type={template.type} />
        </div>

        <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-relaxed text-muted-foreground">
          <VariableHighlight body={template.body} />
        </p>

        <div className="mt-4 flex items-center gap-2 text-[11.5px] text-muted-foreground">
          <span>{variableLabel}</span>
          <span className="text-border">·</span>
          <span>
            {t.used.replace("{n}", formatNumber(template.usageCount, locale))}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="text-[11.5px] whitespace-nowrap text-muted-foreground">
            {t.updated} {formatRelative(template.updatedAt, locale)}
          </span>

          <span className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                toast({
                  title: t.duplicateToast,
                  description: t.duplicateToastHint,
                })
              }
              aria-label={t.duplicate}
              className="grid size-7 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Copy className="size-3.5" />
            </button>
            <Link
              href={href}
              aria-label={t.edit}
              className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Pencil className="size-3.5" />
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
