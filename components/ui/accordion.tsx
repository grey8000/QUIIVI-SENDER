"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  q: string;
  a: string;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
            >
              <span
                className={cn(
                  "text-[15px] font-medium transition-colors",
                  open ? "text-accent" : "text-foreground"
                )}
              >
                {item.q}
              </span>
              <Plus
                className={cn(
                  "size-4 shrink-0 transition-transform duration-200",
                  open ? "rotate-45 text-accent" : "text-muted-foreground"
                )}
              />
            </button>
            {open && (
              <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
