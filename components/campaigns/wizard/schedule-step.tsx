"use client";

import { CalendarClock, Check, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/field";
import type { StepProps } from "@/components/campaigns/wizard/campaign-wizard";

export function ScheduleStep({ draft, update }: StepProps) {
  const { d } = useI18n();
  const t = d.dash.campaigns.wizard.schedule;

  const options = [
    { value: "now" as const, icon: Zap, label: t.now, hint: t.nowHint },
    {
      value: "later" as const,
      icon: CalendarClock,
      label: t.later,
      hint: t.laterHint,
    },
  ];

  return (
    <Card>
      <CardHeader title={t.title} subtitle={t.hint} />

      <div className="space-y-5 px-5 pb-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((option) => {
            const active = draft.schedule === option.value;
            const Icon = option.icon;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => update({ schedule: option.value })}
                className={cn(
                  "flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors",
                  active
                    ? "border-accent bg-accent-soft/50 ring-1 ring-accent/30"
                    : "border-border hover:border-accent/40"
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <Icon className="size-4 text-accent" />
                    <span className="text-[14px] font-semibold tracking-tight text-foreground">
                      {option.label}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid size-4 shrink-0 place-items-center rounded-full border transition-colors",
                      active
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border"
                    )}
                  >
                    {active && <Check className="size-2.5" />}
                  </span>
                </span>
                <span className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {option.hint}
                </span>
              </button>
            );
          })}
        </div>

        {draft.schedule === "later" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.date} htmlFor="wizard-date">
              <Input
                id="wizard-date"
                type="date"
                value={draft.date}
                onChange={(event) => update({ date: event.target.value })}
              />
            </Field>
            <Field label={t.time} htmlFor="wizard-time">
              <Input
                id="wizard-time"
                type="time"
                value={draft.time}
                onChange={(event) => update({ time: event.target.value })}
              />
            </Field>
          </div>
        )}
      </div>
    </Card>
  );
}
