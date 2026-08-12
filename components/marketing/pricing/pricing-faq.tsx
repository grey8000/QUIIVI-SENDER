"use client";

import { useI18n } from "@/lib/i18n";
import { Accordion } from "@/components/ui/accordion";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";

export function PricingFaq() {
  const { d } = useI18n();
  const f = d.pricingPage.faq;

  return (
    <Panel className="mt-3 py-16 sm:mt-4 sm:py-20" innerClassName="max-w-3xl">
      <SectionHeading
        kicker={f.kicker}
        title={f.title1}
        titleAccent={f.titleAccent}
      />
      <div className="mt-10">
        <Accordion items={f.items} />
      </div>
    </Panel>
  );
}
