"use client";

import { ArrowRight, Upload, PenLine, Send } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";

/** Une icône par étape, dans l'ordre de `d.home.how.steps`. */
const icons: LucideIcon[] = [Upload, PenLine, Send];

export function HowItWorks() {
  const { d } = useI18n();
  const h = d.home.how;

  return (
    <Panel className="mt-3 bg-surface py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={h.kicker}
        title={h.title1}
        titleAccent={h.titleAccent}
        subtitle={h.subtitle}
      />

      <ol className="mt-12 grid gap-3 md:grid-cols-3">
        {h.steps.map((step, index) => {
          const Icon = icons[index];

          return (
            <li key={step.title} className="rounded-3xl bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                  <Icon className="size-4.5" />
                </span>
                <span className="font-mono text-[13px] text-muted-foreground">
                  {`0${index + 1}`}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Passerelle vers la section développeurs : les deux publics se croisent
          ici sans que l'un ait l'impression que le produit est fait pour l'autre. */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-card px-6 py-5">
        <p className="text-[15px] text-muted-foreground">{h.devNote}</p>
        <Link
          href="#developers"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent-deep hover:underline"
        >
          {h.devLink}
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </Panel>
  );
}
