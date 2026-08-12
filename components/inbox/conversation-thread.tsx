"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, SendHorizontal } from "lucide-react";
import { useI18n, type Dictionary, type Locale } from "@/lib/i18n";
import { getFlow, MOCK_NOW_MS } from "@/lib/mock";
import { countSegments } from "@/lib/sms";
import type { Conversation, ConversationMessage } from "@/lib/types";
import { cn, dayKeyOf, formatDate, formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TypeChip } from "@/components/shared/message-chips";

// Repères de jour calculés une fois sur l'instant figé de la maquette : le
// séparateur doit dire la même chose au rendu serveur et au rendu client.
const TODAY_KEY = dayKeyOf(new Date(MOCK_NOW_MS).toISOString());
const YESTERDAY_KEY = dayKeyOf(new Date(MOCK_NOW_MS - 86_400_000).toISOString());

/** Les deux derniers jours sont nommés, le reste est daté. */
function dayLabel(iso: string, d: Dictionary, locale: Locale): string {
  const key = dayKeyOf(iso);
  if (key === TODAY_KEY) return d.dash.inbox.today;
  if (key === YESTERDAY_KEY) return d.dash.inbox.yesterday;
  return formatDate(iso, locale);
}

function Bubble({ message }: { message: ConversationMessage }) {
  const { locale } = useI18n();
  const inbound = message.direction === "inbound";

  return (
    <div className={cn("flex flex-col", inbound ? "items-start" : "items-end")}>
      {message.imageUrl && (
        <Image
          src={message.imageUrl}
          alt=""
          width={480}
          height={320}
          className={cn(
            "mb-1 w-[15rem] max-w-[78%] rounded-2xl border border-border object-cover",
            inbound ? "rounded-bl-md" : "rounded-br-md"
          )}
        />
      )}
      <p
        className={cn(
          "max-w-[78%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed whitespace-pre-wrap",
          inbound
            ? "rounded-bl-md bg-muted text-foreground"
            : "rounded-br-md bg-accent text-accent-foreground"
        )}
      >
        {message.body}
      </p>
      <span className="mt-1 px-1 text-[11px] text-muted-foreground">
        {formatTime(message.at, locale)}
      </span>
    </div>
  );
}

export function ConversationThread({
  conversation,
  draft,
  onDraftChange,
  onSend,
  onBack,
  className,
}: {
  conversation: Conversation;
  draft: string;
  onDraftChange: (value: string) => void;
  onSend: () => void;
  onBack: () => void;
  className?: string;
}) {
  const { d, locale } = useI18n();
  const t = d.dash.inbox;
  const flow = getFlow(conversation.flowId);
  const { length, maxPerSegment, segments } = countSegments(draft);
  const scroller = useRef<HTMLDivElement>(null);

  // Le fil s'ouvre sur le dernier message, et y retourne à chaque réponse.
  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [conversation.id, conversation.messages.length]);

  // Le séparateur se calcule par rapport au message précédent, en amont du
  // JSX : pas de variable mutée pendant le rendu.
  const rows = conversation.messages.map((message, index) => ({
    message,
    separator:
      index === 0 ||
      dayKeyOf(message.at) !==
        dayKeyOf(conversation.messages[index - 1].at),
  }));

  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t.title}
          className="-ml-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
        >
          <ArrowLeft className="size-4" />
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold tracking-tight text-foreground">
            {conversation.name ?? t.unknownContact}
          </p>
          <p className="truncate font-mono text-[12px] text-muted-foreground">
            {conversation.phone}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <TypeChip type={conversation.type} />
          {flow && (
            <span className="hidden items-center gap-1.5 text-[12.5px] text-muted-foreground sm:inline-flex">
              <span className={cn("size-1.5 rounded-full", flow.color)} />
              {flow.name}
            </span>
          )}
        </div>
      </div>

      <div
        ref={scroller}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-5"
      >
        {rows.map(({ message, separator }) => (
          <div key={message.id} className="space-y-3">
            {separator && (
              <p className="pt-1 text-center text-[11px] font-medium text-muted-foreground">
                {dayLabel(message.at, d, locale)}
              </p>
            )}
            <Bubble message={message} />
          </div>
        ))}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-end gap-2">
          <textarea
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            placeholder={t.composer}
            rows={2}
            className="min-h-[2.75rem] flex-1 resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-[13px] text-foreground outline-none placeholder:text-muted-foreground focus:border-accent/40 focus:ring-2 focus:ring-accent/15"
          />
          <Button size="icon" onClick={onSend} disabled={draft.trim() === ""}>
            <SendHorizontal className="size-4" />
          </Button>
        </div>
        <p className="mt-1.5 text-[11px] text-muted-foreground">
          {t.counter
            .replace("{used}", String(length))
            .replace("{max}", String(maxPerSegment))
            .replace("{n}", String(Math.max(segments, 1)))}
        </p>
      </div>
    </div>
  );
}
