"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";

export interface CodeSnippet {
  id: string;
  label: string;
  code: string;
}

export function CodeTabs({
  snippets,
  lineNumbers = false,
  className,
}: {
  snippets: CodeSnippet[];
  lineNumbers?: boolean;
  className?: string;
}) {
  const [active, setActive] = useState(snippets[0]?.id);
  const current = snippets.find((s) => s.id === active) ?? snippets[0];

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-xl",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-zinc-800/80 pr-2 pl-2">
        <div className="flex items-center overflow-x-auto">
          {snippets.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              className={cn(
                "cursor-pointer border-b-2 px-3 py-2.5 font-mono text-xs whitespace-nowrap transition-colors",
                s.id === current.id
                  ? "border-accent text-zinc-100"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <CopyButton value={current.code} />
      </div>
      <CodeBlock
        code={current.code}
        showCopy={false}
        lineNumbers={lineNumbers}
        className="rounded-none border-0 shadow-none"
      />
    </div>
  );
}
