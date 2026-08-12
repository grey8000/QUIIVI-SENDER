"use client";

import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/page-hero";
import { CompareTable } from "@/components/marketing/pricing/compare-table";
import { PlanCards } from "@/components/marketing/pricing/plan-cards";
import { VolumeTable } from "@/components/marketing/pricing/volume-table";
import { PricingFaq } from "@/components/marketing/pricing/pricing-faq";
import { CtaBand } from "@/components/marketing/cta-band";

export default function PricingPage() {
  const { d } = useI18n();
  const p = d.pricingPage;

  return (
    <>
      <PageHero
        kicker={p.kicker}
        title={p.title1}
        titleAccent={p.titleAccent}
        subtitle={p.subtitle}
      >
        <Button
          variant="primary"
          size="lg"
          href="/signup"
          className="rounded-full px-6"
        >
          {p.ctaPrimary}
          <ArrowRight className="size-4" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          href="/contact"
          className="rounded-full px-5"
        >
          {p.ctaSecondary}
        </Button>
      </PageHero>
      <CompareTable />
      <PlanCards />
      <VolumeTable />
      <PricingFaq />
      <CtaBand />
    </>
  );
}
