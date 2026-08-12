"use client";

import Image from "next/image";
import { ImagePlus, Plus, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { MOCK_NOW, TEMPLATE_VARIABLES, getTemplate, templates } from "@/lib/mock";
import { SHORT_CODE, extractVariables, type MessageType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Select, Textarea } from "@/components/ui/field";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { Notice } from "@/components/ui/notice";
import { PhonePreview } from "@/components/shared/phone-preview";
import { SegmentCounter } from "@/components/shared/segment-counter";
import { fillVariables } from "@/components/shared/variable-highlight";
import type { StepProps } from "@/components/campaigns/wizard/campaign-wizard";

/** Image posée quand on « choisit » un visuel : la maquette ne lit rien. */
const PLACEHOLDER_IMAGE = "/mock/mms-collection.svg";

export function MessageStep({ draft, update }: StepProps) {
  const { d } = useI18n();
  const t = d.dash.campaigns.wizard.message;
  const variables = extractVariables(draft.body);

  /** Choisir un template remplit d'un coup le type, le texte et l'image. */
  function pickTemplate(templateId: string) {
    const template = templateId ? getTemplate(templateId) : undefined;
    if (!template) {
      update({ templateId: "" });
      return;
    }
    update({
      templateId,
      type: template.type,
      body: template.body,
      imageUrl: template.imageUrl,
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Card className="min-w-0">
        <CardHeader title={t.title} subtitle={t.hint} />

        <div className="space-y-5 px-5 pb-5">
          <Field label={t.fromTemplate} htmlFor="wizard-template">
            <Select
              id="wizard-template"
              value={draft.templateId}
              onChange={(event) => pickTemplate(event.target.value)}
            >
              <option value="">{t.templateNone}</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name} · {d.dash.type[template.type]}
                </option>
              ))}
            </Select>
          </Field>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-foreground">
              {t.type}
            </span>
            <div className="inline-flex w-fit items-center gap-1 rounded-lg bg-muted p-1">
              {(["sms", "mms"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => update({ type: option as MessageType })}
                  className={cn(
                    "cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                    draft.type === option
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {d.dash.type[option]}
                </button>
              ))}
            </div>
          </div>

          {draft.type === "mms" && (
            <div className="space-y-3">
              <Field label={t.image} htmlFor="wizard-image" hint={t.imageHint}>
                {draft.imageUrl ? (
                  <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                    <Image
                      src={draft.imageUrl}
                      alt=""
                      width={480}
                      height={320}
                      className="h-16 w-24 shrink-0 rounded-lg object-cover"
                    />
                    <Button
                      id="wizard-image"
                      variant="outline"
                      size="sm"
                      onClick={() => update({ imageUrl: PLACEHOLDER_IMAGE })}
                    >
                      {t.imageChange}
                    </Button>
                  </div>
                ) : (
                  <FileDropzone
                    icon={ImagePlus}
                    title={t.imageDrop}
                    onPick={() => update({ imageUrl: PLACEHOLDER_IMAGE })}
                  />
                )}
              </Field>

              <Notice icon={ShieldCheck} tone="info" title={t.mmsRuleTitle}>
                {t.mmsRuleBody}
              </Notice>
            </div>
          )}

          <Field label={t.body} htmlFor="wizard-body">
            <Textarea
              id="wizard-body"
              value={draft.body}
              onChange={(event) => update({ body: event.target.value })}
              placeholder={t.bodyPlaceholder}
              rows={5}
            />
          </Field>

          <SegmentCounter
            body={draft.body}
            type={draft.type}
            route={draft.route}
          />

          <div>
            <p className="text-[13px] font-medium text-foreground">{t.insert}</p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              {t.insertHint}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {TEMPLATE_VARIABLES.map((variable) => (
                <button
                  key={variable}
                  type="button"
                  onClick={() =>
                    update((prev) => ({ body: `${prev.body}{{${variable}}}` }))
                  }
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 font-mono text-[11.5px] transition-colors",
                    variables.includes(variable)
                      ? "bg-accent-soft text-accent-deep"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Plus className="size-3" />
                  {variable}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="min-w-0">
        <Card className="lg:sticky lg:top-0">
          <CardHeader title={t.preview} subtitle={t.previewHint} />
          <div className="px-5 pb-6">
            <PhonePreview
              sender={draft.senderId || SHORT_CODE}
              body={fillVariables(
                draft.body.trim() === "" ? t.bodyPlaceholder : draft.body
              )}
              imageUrl={draft.type === "mms" ? draft.imageUrl : undefined}
              at={MOCK_NOW}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
