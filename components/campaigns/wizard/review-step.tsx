"use client";

import { PencilLine } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { MOCK_NOW, getApiKey, getContactList, getFlow, getTemplate } from "@/lib/mock";
import { SHORT_CODE, unitPrice } from "@/lib/types";
import { countSegments } from "@/lib/sms";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";
import { PhonePreview } from "@/components/shared/phone-preview";
import { fillVariables } from "@/components/shared/variable-highlight";
import { audienceCount } from "@/components/campaigns/wizard/audience-step";
import type { CampaignDraft } from "@/components/campaigns/wizard/campaign-wizard";

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-[12.5px] text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right text-[12.5px] font-medium text-foreground">
        {children}
      </dd>
    </div>
  );
}

/** Bouton « Modifier » qui ramène à l'étape correspondante du wizard. */
function EditLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-accent transition-colors hover:text-accent-deep"
    >
      <PencilLine className="size-3" />
      {label}
    </button>
  );
}

export function ReviewStep({
  draft,
  onEdit,
}: {
  draft: CampaignDraft;
  onEdit: (step: number) => void;
}) {
  const { d, locale } = useI18n();
  const w = d.dash.campaigns.wizard;
  const t = w.review;

  const recipients = audienceCount(draft);
  const flow = getFlow(draft.flowId);
  const apiKey = flow ? getApiKey(flow.apiKeyId) : undefined;
  const template = draft.templateId ? getTemplate(draft.templateId) : undefined;

  // Un MMS part à l'unité ; un SMS coûte un segment par segment.
  const { segments } = countSegments(draft.body);
  const billed = draft.type === "mms" ? 1 : Math.max(segments, 1);
  const unit = unitPrice(draft.type, draft.route);
  const total = unit * billed * recipients;

  const audience =
    draft.audienceMode === "file"
      ? w.audience.fileName
      : draft.listIds
          .map((listId) => getContactList(listId)?.name)
          .filter(Boolean)
          .join(", ") || "—";

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-4">
        <Card>
          <CardHeader title={t.title} subtitle={t.hint} />
          <dl className="divide-y divide-border px-5 pb-4">
            <Row label={w.steps.audience}>
              <span className="flex flex-wrap items-center justify-end gap-2">
                <span className="truncate">{audience}</span>
                <EditLink label={t.edit} onClick={() => onEdit(0)} />
              </span>
            </Row>
            <Row label={d.dash.campaigns.columns.recipients}>
              {formatNumber(recipients, locale)}
            </Row>
            <Row label={w.message.type}>
              <span className="flex items-center justify-end gap-2">
                {d.dash.type[draft.type]}
                <EditLink label={t.edit} onClick={() => onEdit(1)} />
              </span>
            </Row>
            {template && (
              <Row label={d.dash.campaigns.detail.fields.template}>
                {template.name}
              </Row>
            )}
            <Row label={d.dash.campaigns.detail.fields.route}>
              <span className="flex items-center justify-end gap-2">
                {d.dash.route[draft.route]}
                <EditLink label={t.edit} onClick={() => onEdit(2)} />
              </span>
            </Row>
            <Row label={d.dash.campaigns.detail.fields.sender}>
              <span className="font-mono">{draft.senderId || SHORT_CODE}</span>
            </Row>
            <Row label={w.sending.flow}>{flow?.name}</Row>
            <Row label={w.sending.apiKey}>
              <span className="font-mono">{apiKey?.masked}</span>
            </Row>
            <Row label={d.dash.campaigns.detail.fields.scheduledAt}>
              <span className="flex items-center justify-end gap-2">
                {draft.schedule === "now"
                  ? w.schedule.now
                  : `${draft.date} · ${draft.time}`}
                <EditLink label={t.edit} onClick={() => onEdit(3)} />
              </span>
            </Row>
          </dl>
        </Card>

        <Card className="border-accent/25 bg-accent-soft/40">
          <div className="flex flex-wrap items-end justify-between gap-4 p-5">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-foreground">
                {t.estimate}
              </p>
              <p className="mt-1 text-[12.5px] text-muted-foreground">
                {t.estimateHint
                  .replace("{recipients}", formatNumber(recipients, locale))
                  .replace("{unit}", formatCurrency(unit * billed, locale, 3))}
              </p>
            </div>
            <p className="text-[1.75rem] leading-none font-semibold tracking-[-0.03em] text-foreground">
              {formatCurrency(total, locale)}
            </p>
          </div>
        </Card>
      </div>

      <div className="min-w-0">
        <Card className="lg:sticky lg:top-0">
          <CardHeader title={w.message.preview} />
          <div className="px-5 pb-6">
            <PhonePreview
              sender={draft.senderId || SHORT_CODE}
              body={fillVariables(draft.body)}
              imageUrl={draft.type === "mms" ? draft.imageUrl : undefined}
              at={MOCK_NOW}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
