"use client";

import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/marketing/panel";

export function CtaBand() {
  const { d } = useI18n();

  return (
    <Panel tone="accent" className="mt-3 py-20 sm:mt-4 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-[26rem] rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -bottom-32 size-[22rem] rounded-full bg-accent-2/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="display-1 text-balance text-white">
          {d.home.ctaTitle1} {d.home.ctaTitle2}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/75">
          {d.home.ctaSubtitle}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            href="/signup"
            className="rounded-full bg-white px-6 text-accent hover:bg-zinc-100"
          >
            {d.home.ctaPrimary}
            <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            href="/contact"
            className="rounded-full border border-white/30 bg-transparent px-5 text-white hover:bg-white/10"
          >
            {d.home.ctaSecondary}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
