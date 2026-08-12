"use client";

import { ArrowRight, Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";
import { cn } from "@/lib/utils";

export function PricingTeaser() {
  const { d } = useI18n();
  const p = d.home.pricing;

  const cards = [
    { data: p.cards.standard, highlighted: false },
    { data: p.cards.premium, highlighted: true },
    { data: p.cards.mms, highlighted: false },
  ];

  return (
    <Panel className="mt-3 py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={p.kicker}
        title={p.title1}
        titleAccent={p.titleAccent}
        subtitle={p.subtitle}
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-3 md:grid-cols-3">
        {cards.map(({ data, highlighted }) => (
          <div
            key={data.name}
            className={cn(
              "relative flex flex-col rounded-3xl p-7",
              highlighted ? "bg-accent text-white" : "bg-surface"
            )}
          >
            {highlighted && (
              <span className="absolute top-5 right-5 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white">
                {p.mostPopular}
              </span>
            )}
            <h3
              className={cn(
                "text-[13px] font-medium",
                highlighted ? "text-white/80" : "text-muted-foreground"
              )}
            >
              {data.name}
            </h3>
            <p className="mt-4 flex items-baseline gap-1.5">
              <span
                className={cn(
                  "text-[2.5rem] leading-none font-semibold tracking-[-0.03em]",
                  highlighted ? "text-white" : "text-foreground"
                )}
              >
                {data.price}
              </span>
              <span
                className={cn(
                  "text-sm",
                  highlighted ? "text-white/70" : "text-muted-foreground"
                )}
              >
                {p.perMessage}
              </span>
            </p>
            <ul className="mt-7 flex-1 space-y-3">
              {data.features.map((feature) => (
                <li
                  key={feature.label}
                  className="flex items-start gap-2.5 text-sm"
                >
                  {feature.included ? (
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        highlighted ? "text-white" : "text-emerald-600"
                      )}
                    />
                  ) : (
                    <X
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        highlighted ? "text-white/40" : "text-muted-foreground/40"
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      highlighted
                        ? feature.included
                          ? "text-white"
                          : "text-white/50"
                        : feature.included
                          ? "text-foreground"
                          : "text-muted-foreground/70"
                    )}
                  >
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button variant="outline" href="/pricing" className="rounded-full px-5">
          {p.seeAll}
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </Panel>
  );
}
