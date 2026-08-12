"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { WEBHOOK_EVENTS, type WebhookEvent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { useEventDescription } from "@/components/developers/webhook-bits";

const DEFAULT_EVENTS: WebhookEvent[] = ["message.delivered", "message.failed"];

export function WebhookCreateModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { d } = useI18n();
  const { toast } = useToast();
  const describe = useEventDescription();
  const t = d.dash.webhooks.create;

  const [url, setUrl] = useState("");
  const [label, setLabel] = useState("");
  const [events, setEvents] = useState<WebhookEvent[]>(DEFAULT_EVENTS);

  const valid = url.trim().startsWith("https://") && events.length > 0;

  function toggleEvent(event: WebhookEvent) {
    setEvents((prev) =>
      prev.includes(event)
        ? prev.filter((item) => item !== event)
        : [...prev, event]
    );
  }

  function submit() {
    toast({ title: t.toast, description: t.toastHint, variant: "success" });
    close();
  }

  function close() {
    setUrl("");
    setLabel("");
    setEvents(DEFAULT_EVENTS);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={t.title}
      description={t.description}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={close}>
            {t.cancel}
          </Button>
          <Button onClick={submit} disabled={!valid}>
            {t.submit}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <Field label={t.url} htmlFor="hook-url" hint={t.urlHint}>
          <Input
            id="hook-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder={t.urlPlaceholder}
            className="font-mono text-[13px]"
          />
        </Field>

        <Field label={t.label} htmlFor="hook-label">
          <Input
            id="hook-label"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder={t.labelPlaceholder}
          />
        </Field>

        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-foreground">
            {t.events}
          </span>
          <div className="grid gap-2 sm:grid-cols-2">
            {WEBHOOK_EVENTS.map((event) => {
              const selected = events.includes(event);

              return (
                <button
                  key={event}
                  type="button"
                  onClick={() => toggleEvent(event)}
                  className={cn(
                    "flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition-colors",
                    selected
                      ? "border-accent bg-accent-soft/50 ring-1 ring-accent/30"
                      : "border-border hover:border-accent/40"
                  )}
                >
                  <span
                    className={cn(
                      "mt-px grid size-4 shrink-0 place-items-center rounded border transition-colors",
                      selected
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border"
                    )}
                  >
                    {selected && <Check className="size-2.5" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[12px] text-foreground">
                      {event}
                    </span>
                    <span className="mt-1 block text-[12px] leading-relaxed text-muted-foreground">
                      {describe(event)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">{t.eventsHint}</p>
        </div>
      </div>
    </Modal>
  );
}
