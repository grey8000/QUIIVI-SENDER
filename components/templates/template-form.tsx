"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileWarning, ImagePlus, Plus, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { TEMPLATE_VARIABLES, getTemplate, MOCK_NOW } from "@/lib/mock";
import { SHORT_CODE, extractVariables, type MessageType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Textarea } from "@/components/ui/field";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { Notice } from "@/components/ui/notice";
import { useToast } from "@/components/ui/toast";
import { PhonePreview } from "@/components/shared/phone-preview";
import { SegmentCounter } from "@/components/shared/segment-counter";
import {
  VariableHighlight,
  fillVariables,
} from "@/components/shared/variable-highlight";

/** Image posée quand on « choisit » un visuel : la maquette ne lit rien. */
const PLACEHOLDER_IMAGE = "/mock/mms-collection.svg";

export function TemplateForm({ id }: { id?: string }) {
  const { d } = useI18n();
  const { toast } = useToast();
  const router = useRouter();
  const t = d.dash.templates.form;

  const existing = id ? getTemplate(id) : undefined;
  const editing = id !== undefined;

  const [name, setName] = useState(existing?.name ?? "");
  const [type, setType] = useState<MessageType>(existing?.type ?? "sms");
  const [body, setBody] = useState(existing?.body ?? "");
  const [imageUrl, setImageUrl] = useState(existing?.imageUrl);

  if (editing && !existing) {
    return (
      <div className="mx-auto max-w-[80rem]">
        <Card>
          <EmptyState
            icon={FileWarning}
            title={t.notFoundTitle}
            body={t.notFoundBody}
            action={t.notFoundAction}
            actionHref="/templates"
          />
        </Card>
      </div>
    );
  }

  const variables = extractVariables(body);

  function insert(variable: string) {
    // Ajout en fin de message : sans référence au champ, on ne peut pas
    // connaître la position du curseur de façon fiable.
    setBody((prev) => `${prev}{{${variable}}}`);
  }

  function switchType(next: MessageType) {
    setType(next);
    // Un SMS ne porte pas d'image : on la retire pour que l'aperçu et le coût
    // restent cohérents avec le type choisi.
    if (next === "sms") setImageUrl(undefined);
  }

  function save() {
    toast({
      title: t.savedToast,
      description: t.savedToastHint,
      variant: "success",
    });
    router.push("/templates");
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/templates"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t.back}
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
          {editing ? t.editTitle : t.newTitle}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {editing ? t.editSubtitle : t.newSubtitle}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <Card>
            <div className="space-y-5 p-5">
              <Field label={t.name} htmlFor="template-name">
                <Input
                  id="template-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t.namePlaceholder}
                />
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
                      onClick={() => switchType(option)}
                      className={cn(
                        "cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                        type === option
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {d.dash.type[option]}
                    </button>
                  ))}
                </div>
              </div>

              {type === "mms" && (
                <div className="space-y-3">
                  <Field label={t.image} htmlFor="template-image" hint={t.imageHint}>
                    {imageUrl ? (
                      <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                        <Image
                          src={imageUrl}
                          alt=""
                          width={480}
                          height={320}
                          className="h-16 w-24 shrink-0 rounded-lg object-cover"
                        />
                        <Button
                          id="template-image"
                          variant="outline"
                          size="sm"
                          onClick={() => setImageUrl(PLACEHOLDER_IMAGE)}
                        >
                          {t.imageChange}
                        </Button>
                      </div>
                    ) : (
                      <FileDropzone
                        icon={ImagePlus}
                        title={t.imageDrop}
                        onPick={() => setImageUrl(PLACEHOLDER_IMAGE)}
                      />
                    )}
                  </Field>

                  <Notice icon={ShieldCheck} tone="info" title={t.mmsRuleTitle}>
                    {t.mmsRuleBody}
                  </Notice>
                </div>
              )}

              <Field label={t.body} htmlFor="template-body">
                <Textarea
                  id="template-body"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder={t.bodyPlaceholder}
                  rows={5}
                />
              </Field>

              <SegmentCounter body={body} type={type} />

              <div>
                <p className="text-[13px] font-medium text-foreground">
                  {t.insert}
                </p>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  {t.insertHint}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TEMPLATE_VARIABLES.map((variable) => (
                    <button
                      key={variable}
                      type="button"
                      onClick={() => insert(variable)}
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

          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" href="/templates">
              {t.cancel}
            </Button>
            <Button onClick={save} disabled={name.trim() === "" || body.trim() === ""}>
              {editing ? t.save : t.create}
            </Button>
          </div>
        </div>

        <div className="min-w-0">
          {/* Collant : l'aperçu reste visible pendant qu'on écrit le message. */}
          <Card className="lg:sticky lg:top-0">
            <CardHeader title={t.preview} subtitle={t.previewHint} />
            {/* Même à vide, l'aperçu montre des valeurs réelles : le texte
                d'exemple passe par le même remplissage de variables. */}
            <div className="px-5 pb-6">
              <PhonePreview
                sender={SHORT_CODE}
                body={fillVariables(body.trim() === "" ? t.bodyPlaceholder : body)}
                imageUrl={type === "mms" ? imageUrl : undefined}
                at={MOCK_NOW}
              />

              {variables.length > 0 && (
                <p className="mt-4 text-center text-[12px] leading-relaxed text-muted-foreground">
                  <VariableHighlight body={body} />
                </p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
