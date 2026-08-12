"use client";

import Image from "next/image";
import { ImagePlus, Inbox, Lock, MessageSquareOff, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { flows, getApiKey, getFlow } from "@/lib/mock";
import {
  SHORT_CODE,
  allowsReplies,
  allowsSenderId,
  type MessageRoute,
  type MessageType,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { Notice } from "@/components/ui/notice";
import { RouteSelector } from "@/components/shared/route-selector";
import { SegmentCounter } from "@/components/shared/segment-counter";
import type { PlaygroundProps } from "@/components/playground/playground-view";

/** Image posée quand on « choisit » un visuel : la maquette ne lit rien. */
const PLACEHOLDER_IMAGE = "/mock/mms-collection.svg";

export function ComposeForm({
  draft,
  update,
  onSend,
  canSend,
}: PlaygroundProps & { onSend: () => void; canSend: boolean }) {
  const { d } = useI18n();
  const p = d.dash.playground;
  const t = p.form;
  const s = d.dash.campaigns.wizard.sending;

  const flow = getFlow(draft.flowId);
  const apiKey = flow ? getApiKey(flow.apiKeyId) : undefined;
  const senderAllowed = allowsSenderId(draft.route);
  const replies = allowsReplies(draft.type, draft.route);

  return (
    <Card>
      <CardHeader title={t.title} subtitle={t.hint} />

      <div className="space-y-5 px-5 pb-5">
        <Field label={t.to} htmlFor="pg-to" hint={t.toHint}>
          {/* Le préfixe reste hors du champ : il n'est pas modifiable et
              n'a donc rien à faire dans la valeur saisie. */}
          <div className="flex items-center rounded-lg border border-input bg-card transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
            <span className="pl-3 font-mono text-sm text-muted-foreground">
              +33
            </span>
            <input
              id="pg-to"
              value={draft.phone}
              onChange={(event) =>
                update({ phone: event.target.value.replace(/\D/g, "") })
              }
              inputMode="numeric"
              maxLength={9}
              placeholder="612345678"
              className="w-full min-w-0 bg-transparent px-2 py-2 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
            />
          </div>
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

        <RouteSelector
          value={draft.route}
          onChange={(route: MessageRoute) => update({ route })}
          type={draft.type}
        />

        {senderAllowed ? (
          <Field label={s.senderId} htmlFor="pg-sender" hint={s.senderIdHint}>
            <Input
              id="pg-sender"
              value={draft.senderId}
              onChange={(event) =>
                update({ senderId: event.target.value.toUpperCase() })
              }
              placeholder="MAISONRIV"
              maxLength={11}
              className="font-mono"
            />
          </Field>
        ) : (
          <Notice
            icon={Lock}
            tone="neutral"
            title={s.senderIdLocked.replace("{code}", SHORT_CODE)}
          >
            {s.senderIdLockedHint}
          </Notice>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={s.flow} htmlFor="pg-flow">
            <Select
              id="pg-flow"
              value={draft.flowId}
              onChange={(event) => update({ flowId: event.target.value })}
            >
              {flows.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field label={s.apiKey} htmlFor="pg-key">
            <Input
              id="pg-key"
              value={apiKey?.masked ?? ""}
              readOnly
              className="cursor-not-allowed font-mono text-muted-foreground"
            />
          </Field>
        </div>

        {draft.type === "mms" && (
          <Field label={t.image} htmlFor="pg-image" hint={t.imageHint}>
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
                  id="pg-image"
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
        )}

        <Field label={t.body} htmlFor="pg-body">
          <Textarea
            id="pg-body"
            value={draft.body}
            onChange={(event) => update({ body: event.target.value })}
            placeholder={t.bodyPlaceholder}
            rows={4}
          />
        </Field>

        <SegmentCounter
          body={draft.body}
          type={draft.type}
          route={draft.route}
        />

        <Notice
          icon={replies ? Inbox : MessageSquareOff}
          tone={replies ? "info" : "warning"}
          title={replies ? s.repliesOn : s.repliesOff}
        >
          {replies ? s.repliesOnBody : s.repliesOffBody}
        </Notice>

        <Button className="w-full" onClick={onSend} disabled={!canSend}>
          <Send className="size-4" />
          {t.send}
        </Button>
      </div>
    </Card>
  );
}
