"use client";

import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";

type StatusTone = "delivered" | "sent" | "failed" | "received";

const chipTones: Record<StatusTone, string> = {
  delivered: "bg-emerald-50 text-emerald-700",
  sent: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-600",
  received: "bg-violet-50 text-violet-700",
};

function StatusChip({ tone, label }: { tone: StatusTone; label: string }) {
  return (
    <span
      className={`w-fit shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${chipTones[tone]}`}
    >
      {label}
    </span>
  );
}

function TrackingVisual() {
  const { d } = useI18n();
  const s = d.home.platform.statuses;

  const rows: {
    tone: StatusTone;
    label: string;
    detail: string;
    time: string;
  }[] = [
    {
      tone: "delivered",
      label: s.delivered,
      detail: "msg_8fk2 · +33 6 12 34 56 78",
      time: "09:41:07",
    },
    {
      tone: "sent",
      label: s.sent,
      detail: "msg_9dq1 · +33 7 44 21 90 55",
      time: "09:41:02",
    },
    {
      tone: "failed",
      label: s.failed,
      detail: `msg_2xj9 · ${s.failReason}`,
      time: "09:40:58",
    },
    {
      tone: "received",
      label: s.received,
      detail: "“OUI” · +33 6 98 32 47 10",
      time: "09:39:44",
    },
  ];

  return (
    <div className="rounded-2xl bg-card px-4 py-1 shadow-sm">
      {rows.map((row) => (
        <div
          key={row.detail}
          className="flex items-center gap-3 border-b border-border py-3 last:border-0"
        >
          <StatusChip tone={row.tone} label={row.label} />
          <span className="truncate font-mono text-[11px] text-muted-foreground">
            {row.detail}
          </span>
          <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground/60">
            {row.time}
          </span>
        </div>
      ))}
    </div>
  );
}

function InboundVisual() {
  const { d } = useI18n();
  const inbound = d.home.platform.inbound;
  const s = d.home.platform.statuses;

  return (
    <div className="flex h-full flex-col justify-center gap-2.5 rounded-2xl bg-card p-5 shadow-sm">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent px-3.5 py-2 text-[13px] leading-snug text-accent-foreground">
        {inbound.out}
      </div>
      <div className="w-fit rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 text-[13px] text-foreground">
        {inbound.in}
      </div>
      <div className="flex items-center gap-2">
        <StatusChip tone="received" label={s.received} />
        <span className="font-mono text-[10px] text-muted-foreground/60">
          {inbound.time}
        </span>
      </div>
    </div>
  );
}

export function BentoFeatures() {
  const { d } = useI18n();
  const p = d.home.platform;

  const pillars = [p.pillars.routes, p.pillars.campaigns, p.pillars.templates];

  return (
    <Panel id="features" className="mt-3 py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={p.kicker}
        title={p.title1}
        titleAccent={p.titleAccent}
        subtitle={p.subtitle}
      />

      <div className="mt-12 grid gap-3 md:grid-cols-2">
        <div className="flex flex-col rounded-3xl bg-accent-soft p-6">
          <div className="flex-1">
            <TrackingVisual />
          </div>
          <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
            {p.tracking.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            {p.tracking.description}
          </p>
        </div>

        <div className="flex flex-col rounded-3xl bg-accent-2-soft p-6">
          <div className="flex-1">
            <InboundVisual />
          </div>
          <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
            {p.inbound.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            {p.inbound.description}
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="rounded-3xl bg-surface p-6">
            <span className="inline-flex rounded-full bg-card px-2.5 py-1 font-mono text-[10px] tracking-wider text-accent-deep">
              {pillar.tag}
            </span>
            <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
              {pillar.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
