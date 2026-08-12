"use client";

import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";
import { cn } from "@/lib/utils";

export function PlanCards() {
  const { d } = useI18n();
  const p = d.pricingPage.plans;

  const plans = [
    {
      data: p.cards.starter,
      highlighted: false,
      href: "/signup",
      showPeriod: false,
    },
    {
      data: p.cards.business,
      highlighted: true,
      href: "/signup",
      showPeriod: true,
    },
    {
      data: p.cards.enterprise,
      highlighted: false,
      href: "/contact",
      showPeriod: false,
    },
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
        {plans.map(({ data, highlighted, href, showPeriod }) => (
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
              {showPeriod && (
                <span
                  className={cn(
                    "text-sm",
                    highlighted ? "text-white/70" : "text-muted-foreground"
                  )}
                >
                  {p.perMonth}
                </span>
              )}
            </p>
            <p
              className={cn(
                "mt-3 text-sm leading-relaxed",
                highlighted ? "text-white/75" : "text-muted-foreground"
              )}
            >
              {data.description}
            </p>
            <ul className="mt-7 flex-1 space-y-2.5">
              {data.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      highlighted ? "text-white" : "text-emerald-600"
                    )}
                  />
                  <span className={highlighted ? "text-white" : "text-foreground"}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            <Button
              href={href}
              variant={highlighted ? undefined : "outline"}
              className={cn(
                "mt-8 w-full rounded-full",
                highlighted && "bg-white text-accent hover:bg-zinc-100"
              )}
            >
              {data.cta}
            </Button>
          </div>
        ))}
      </div>
    </Panel>
  );
}
