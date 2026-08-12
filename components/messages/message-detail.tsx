"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  FileWarning,
  Inbox,
  MessageSquareOff,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { getApiKey, getFlow, getMessage } from "@/lib/mock";
import { countSegments } from "@/lib/sms";
import { allowsReplies, SHORT_CODE, type Message } from "@/lib/types";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { StatusBadge } from "@/components/ui/status-badge";
import { EventTimeline } from "@/components/shared/event-timeline";
import { PhonePreview } from "@/components/shared/phone-preview";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";

/** Réponse de l'API telle qu'elle serait renvoyée par GET /v1/messages/:id. */
function buildPayload(message: Message): string {
  return JSON.stringify(
    {
      id: message.id,
      object: "message",
      direction: message.direction,
      type: message.type,
      route: message.route,
      status: message.status,
      to: message.to.replace(/\s/g, ""),
      from: message.from,
      body: message.body,
      ...(message.imageUrl
        ? { media_url: `https://cdn.quiivi.com${message.imageUrl}` }
        : {}),
      segments: message.segments,
      encoding: message.encoding,
      cost: message.cost,
      currency: "EUR",
      flow: message.flowId,
      api_key: message.apiKeyId,
      ...(message.failureReason
        ? { failure_reason: message.failureReason }
        : {}),
      created_at: message.createdAt,
    },
    null,
    2
  );
}

function InfoRow({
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

export function MessageDetail({ id }: { id: string }) {
  const { d, locale } = useI18n();
  const t = d.dash.messages.detail;
  const message = getMessage(id);

  if (!message) {
    return (
      <div className="mx-auto max-w-[80rem]">
        <Card>
          <EmptyState
            icon={FileWarning}
            title={t.notFoundTitle}
            body={t.notFoundBody}
            action={t.notFoundAction}
            actionHref="/messages"
          />
        </Card>
      </div>
    );
  }

  const flow = getFlow(message.flowId);
  const apiKey = getApiKey(message.apiKeyId);
  const inbound = message.direction === "inbound";
  const peer = inbound ? message.from : message.to;
  const brandSide = inbound ? message.to : message.from;
  const { maxPerSegment } = countSegments(message.body);
  const repliesOn = allowsReplies(message.type, message.route);

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/messages"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t.back}
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-mono text-xl font-semibold tracking-tight text-foreground">
          {peer}
        </h1>
        <StatusBadge status={message.status} dot />
        <TypeChip type={message.type} />
        <RouteChip route={message.route} />
        {inbound && (
          <span className="inline-flex items-center gap-1 text-[12.5px] text-muted-foreground">
            <Inbox className="size-3.5" />
            {t.inbound}
          </span>
        )}
      </div>

      {message.failureReason && (
        <Notice icon={AlertCircle} tone="danger" title={t.failureTitle}>
          {message.failureReason}
        </Notice>
      )}

      {/* `min-w-0` : sans ça, la colonne implicite (sous `lg`) s'aligne sur le
          max-content du bloc de code et déborde horizontalement. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={t.timeline} />
            <EventTimeline events={message.events} />
          </Card>

          <Card className="overflow-hidden">
            <CardHeader title={t.payload} />
            <div className="px-5 pb-5">
              <CodeBlock code={buildPayload(message)} />
            </div>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={t.preview} />
            <div className="px-5 pb-6">
              <PhonePreview
                sender={brandSide}
                body={message.body}
                imageUrl={message.imageUrl}
                at={message.createdAt}
                incoming={!inbound}
              />
            </div>
          </Card>

          <Card>
            <CardHeader title={t.details} />
            <dl className="divide-y divide-border px-5 pb-4">
              <InfoRow label={t.fields.id}>
                <span className="font-mono">{message.id}</span>
              </InfoRow>
              <InfoRow label={t.fields.type}>{d.dash.type[message.type]}</InfoRow>
              <InfoRow label={t.fields.route}>
                {d.dash.route[message.route]}
              </InfoRow>
              <InfoRow label={t.fields.from}>
                <span className="font-mono">{message.from}</span>
                <span className="ml-1.5 font-sans font-normal text-muted-foreground">
                  {!inbound &&
                    (message.from === SHORT_CODE ? t.shortCode : t.senderId)}
                </span>
              </InfoRow>
              <InfoRow label={t.fields.to}>
                <span className="font-mono">{message.to}</span>
              </InfoRow>
              <InfoRow label={t.fields.flow}>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`size-1.5 rounded-full ${flow?.color ?? "bg-zinc-400"}`}
                  />
                  {flow?.name}
                </span>
              </InfoRow>
              <InfoRow label={t.fields.apiKey}>{apiKey?.name}</InfoRow>
              <InfoRow label={t.fields.segments}>
                {t.segmentsValue
                  .replace("{n}", String(message.segments))
                  .replace("{max}", String(maxPerSegment))}
              </InfoRow>
              <InfoRow label={t.fields.encoding}>
                <span className="font-mono">{message.encoding}</span>
              </InfoRow>
              <InfoRow label={t.fields.cost}>
                {message.cost === 0
                  ? t.free
                  : formatCurrency(message.cost, locale, 3)}
              </InfoRow>
              <InfoRow label={t.fields.createdAt}>
                {formatDateTime(message.createdAt, locale)}
              </InfoRow>
            </dl>
          </Card>

          <Notice
            icon={repliesOn ? Inbox : MessageSquareOff}
            tone={repliesOn ? "info" : "neutral"}
            title={repliesOn ? t.repliesOnTitle : t.repliesOffTitle}
          >
            {repliesOn ? t.repliesOnBody : t.repliesOffBody}
          </Notice>
        </div>
      </div>
    </div>
  );
}
