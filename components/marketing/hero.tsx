"use client";

import { useState } from "react";
import { ArrowRight, CalendarClock, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { VariableHighlight } from "@/components/shared/variable-highlight";
import { cn } from "@/lib/utils";

const statusTones: Record<string, string> = {
  delivered: "bg-emerald-50 text-emerald-700",
  sent: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-600",
};

function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-emerald-300">{children}</span>;
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-zinc-400">{children}</span>;
}

/** Onglet « Avec l'API » : l'appel SDK, tel qu'un développeur l'écrirait. */
function ApiPane() {
  const { d } = useI18n();
  const dg = d.home.diagram;

  return (
    <div className="bg-ink p-5">
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-zinc-300">
          {dg.endpoint}
        </span>
        <span className="font-mono text-[11px] text-zinc-500">
          {dg.filename}
        </span>
      </div>
      <pre className="mt-4 overflow-x-auto font-mono text-[12.5px] leading-[1.85] text-zinc-200">
        <span className="block">
          <span className="text-violet-300">await</span> quiivi.messages.
          <span className="text-white">send</span>({"{"}
        </span>
        <span className="block">
          {"  "}
          <Key>to</Key>: <Str>&quot;+33 6 12 34 56 78&quot;</Str>,
        </span>
        <span className="block">
          {"  "}
          <Key>route</Key>: <Str>&quot;premium&quot;</Str>,
        </span>
        <span className="block">
          {"  "}
          <Key>from</Key>: <Str>&quot;MAISONRIV&quot;</Str>,
        </span>
        <span className="block">
          {"  "}
          <Key>body</Key>: <Str>&quot;{dg.bubble}&quot;</Str>,
        </span>
        <span className="block">{"});"}</span>
      </pre>
    </div>
  );
}

/**
 * Onglet « Sans code » : le même envoi, composé à la souris. C'est la vue par
 * défaut — la promesse de la home est qu'on n'a pas besoin d'être développeur.
 */
function BuilderPane() {
  const { d } = useI18n();
  const b = d.home.showcase.builder;

  return (
    <div className="bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-semibold text-foreground">
          {b.title}
        </span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] whitespace-nowrap text-muted-foreground">
          {b.step}
        </span>
      </div>

      <p className="mt-4 text-[10.5px] font-medium tracking-wider text-muted-foreground uppercase">
        {b.audienceLabel}
      </p>
      <div className="mt-1.5 flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3 py-2.5">
        <Users className="size-3.5 shrink-0 text-accent" />
        <span className="truncate text-[13.5px] font-medium text-foreground">
          {b.audienceValue}
        </span>
        <span className="ml-auto shrink-0 text-[12px] text-muted-foreground">
          {b.audienceMeta}
        </span>
      </div>

      <p className="mt-3.5 text-[10.5px] font-medium tracking-wider text-muted-foreground uppercase">
        {b.messageLabel}
      </p>
      <div className="mt-1.5 rounded-xl border border-border bg-surface px-3 py-2.5">
        <VariableHighlight
          body={b.messageValue}
          className="text-[13.5px] leading-relaxed text-foreground"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] text-muted-foreground">
          {b.metaLeft} · {b.metaRight}
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-[12.5px] font-medium text-accent-foreground">
          <CalendarClock className="size-3.5" />
          {b.cta}
        </span>
      </div>
    </div>
  );
}

/**
 * Faux écran produit : l'envoi à gauche — au clic ou en code selon l'onglet —
 * et les statuts qui tombent à droite, identiques dans les deux cas.
 */
function HeroShowcase() {
  const { d } = useI18n();
  const s = d.home.showcase;
  const statusLabel: Record<string, string> = d.home.platform.statuses;
  const [mode, setMode] = useState<"noCode" | "api">("noCode");

  const tabs: { id: "noCode" | "api"; label: string }[] = [
    { id: "noCode", label: s.tabs.noCode },
    { id: "api", label: s.tabs.api },
  ];

  return (
    <div className="mt-12">
      <div className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            aria-pressed={mode === tab.id}
            className={cn(
              "rounded-full px-4 py-1.5 text-[13px] font-medium transition",
              mode === tab.id
                ? "bg-white text-ink"
                : "text-zinc-400 hover:text-white"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-2 shadow-2xl backdrop-blur-sm">
        <div className="overflow-hidden rounded-[1.15rem] bg-card">
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
            </div>
            <span className="mx-auto rounded-full bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
              {mode === "noCode" ? s.builderUrl : s.url}
            </span>
          </div>

          <div className="grid gap-px bg-border lg:grid-cols-2">
            {mode === "noCode" ? <BuilderPane /> : <ApiPane />}

            <div className="bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-foreground">
                {s.columns.status}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                {s.liveLabel}
              </span>
            </div>

            <div className="mt-4 divide-y divide-border">
              {s.rows.map((row) => (
                <div
                  key={row.to}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[12.5px] text-foreground">
                      {row.to}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {row.route} · {row.time}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${statusTones[row.status]}`}
                  >
                    {statusLabel[row.status]}
                  </span>
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { d } = useI18n();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-ink px-6 pt-20 pb-16 text-white sm:px-10 lg:pt-28">
      <div
        aria-hidden
        className="glow-accent pointer-events-none absolute -top-56 left-1/2 h-[38rem] w-[60rem] -translate-x-1/2 [--glow:0.55]"
      />

      <div className="relative mx-auto max-w-[74rem]">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pr-3.5 pl-1.5 text-xs text-zinc-300">
            <span className="rounded-full bg-accent-2 px-2 py-0.5 text-[11px] font-semibold text-white">
              {d.home.heroBadgeTag}
            </span>
            {d.home.heroBadge}
          </span>

          <h1 className="display-1 mt-7 text-balance text-white">
            {d.home.heroTitle1} {d.home.heroTitle2}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400">
            {d.home.heroSubtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              size="lg"
              href="/signup"
              className="rounded-full px-6"
            >
              {d.home.heroCtaPrimary}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              href="/pricing"
              className="rounded-full bg-white px-6 text-ink hover:bg-zinc-200"
            >
              {d.home.heroCtaSecondary}
            </Button>
          </div>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}
