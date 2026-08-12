"use client";

import { Check, Terminal } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { CodeTabs } from "@/components/ui/code-tabs";
import { Panel } from "@/components/marketing/panel";
import {
  curlSnippet,
  goSnippet,
  nodeSnippet,
  phpSnippet,
  pythonSnippet,
} from "@/lib/code-snippets";

export function CodeSection() {
  const { d } = useI18n();
  const it = d.home.integrate;

  const snippets = [
    { id: "node", label: "Node.js", code: nodeSnippet() },
    { id: "python", label: "Python", code: pythonSnippet() },
    { id: "php", label: "PHP", code: phpSnippet() },
    { id: "go", label: "Go", code: goSnippet() },
    { id: "curl", label: "cURL", code: curlSnippet() },
  ];

  return (
    <Panel id="developers" tone="dark" className="mt-3 py-16 sm:mt-4 sm:py-20">
      <div
        aria-hidden
        className="glow-accent pointer-events-none absolute -right-32 -bottom-40 h-[30rem] w-[40rem] [--glow:0.4]"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-zinc-300">
              {it.kicker}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-violet-200">
              <Terminal className="size-3.5" />
              {it.audienceTag}
            </span>
          </div>
          <h2 className="display-2 mt-5 text-balance text-white">
            {it.title1} <span className="text-violet-300">{it.titleAccent}</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-zinc-400">
            {it.subtitle}
          </p>

          <ul className="mt-8 space-y-3">
            {it.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 text-[15px] text-zinc-300"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/20">
                  <Check className="size-3 text-violet-300" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          {/* Filet de sécurité pour les non-techniques : sans cette phrase, la
              section code laisse croire que la plateforme se pilote en console. */}
          <p className="mt-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-[14px] leading-relaxed text-zinc-400">
            {it.noCodeNote}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-2 backdrop-blur-sm">
          <CodeTabs
            snippets={snippets}
            lineNumbers
            className="rounded-[1.15rem] border-white/10 shadow-none"
          />
        </div>
      </div>
    </Panel>
  );
}
