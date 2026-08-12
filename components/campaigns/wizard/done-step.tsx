"use client";

import { CalendarClock, PartyPopper } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** Écran de fin du wizard — la maquette s'arrête ici, rien n'est envoyé. */
export function DoneStep({ scheduled }: { scheduled: boolean }) {
  const { d } = useI18n();
  const t = d.dash.campaigns.wizard.review;
  const Icon = scheduled ? CalendarClock : PartyPopper;

  return (
    <div className="mx-auto max-w-[36rem]">
      <Card>
        <div className="flex flex-col items-center px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent">
            <Icon className="size-6" />
          </span>

          <h1 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-foreground">
            {scheduled ? t.doneScheduledTitle : t.doneTitle}
          </h1>
          <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            {t.doneBody}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Button href="/campaigns">{t.doneAction}</Button>
            <Button variant="outline" href="/campaigns/new">
              {t.doneSecondary}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
