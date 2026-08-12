"use client";

import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

export default function NotFound() {
  const { d } = useI18n();
  const n = d.notFound;

  return (
    <div
      data-vitrine
      className="relative flex min-h-screen flex-col bg-surface text-foreground"
    >
      {/* Halo plus large que l'écran : on le rogne pour ne pas créer de
          défilement horizontal sur mobile. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="glow-accent absolute -top-40 left-1/2 h-[28rem] w-[54rem] -translate-x-1/2" />
      </div>

      <header className="relative px-6 py-6">
        <Logo />
      </header>

      <main className="relative flex flex-1 items-center justify-center px-6 py-10">
        <div className="max-w-lg text-center">
          <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent-deep">
            {n.code}
          </span>
          <h1 className="display-1 mt-5 text-balance text-foreground">
            {n.title1} <span className="text-accent">{n.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            {n.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              size="lg"
              href="/"
              className="rounded-full px-6"
            >
              {n.home}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="/docs"
              className="rounded-full px-5"
            >
              {n.docs}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
