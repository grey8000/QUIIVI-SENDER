"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/marketing/panel";

export function EnterpriseBand({ onRequestQuote }: { onRequestQuote: () => void }) {
  const { d } = useI18n();
  const e = d.contact.enterprise;

  return (
    <Panel className="mt-3 py-16 sm:mt-4 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-14">
        <div>
          <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-deep">
            {e.kicker}
          </span>
          <h2 className="display-2 mt-5 text-balance text-foreground">
            {e.title1} <span className="text-accent">{e.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {e.body}
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {e.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                <span className="text-foreground">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-surface p-7">
          <Button
            size="lg"
            className="w-full rounded-full"
            onClick={onRequestQuote}
          >
            {e.cta}
            <ArrowRight className="size-4" />
          </Button>
          <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
            {e.ctaHint}
          </p>

          <div className="my-6 border-t border-border" />

          <p className="text-[13px] font-medium text-muted-foreground">
            {e.altLabel}
          </p>
          <a
            href={`mailto:${e.email}`}
            className="mt-1.5 block text-[15px] font-medium text-foreground transition-colors hover:text-accent"
          >
            {e.email}
          </a>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            {e.response}
          </p>

          <Link
            href="/pricing#volume"
            className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-accent-deep"
          >
            {e.seePricing}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </Panel>
  );
}
