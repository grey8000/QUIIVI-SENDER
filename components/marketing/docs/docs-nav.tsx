"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const DOC_SECTIONS = [
  "intro",
  "auth",
  "sendSms",
  "sendMms",
  "routes",
  "inbound",
  "webhooks",
  "errors",
] as const;

export type DocSection = (typeof DOC_SECTIONS)[number];

export function DocsNav() {
  const { d } = useI18n();
  const [active, setActive] = useState<DocSection>(DOC_SECTIONS[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) {
          setActive(visible.target.id as DocSection);
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );

    for (const id of DOC_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-24 hidden self-start lg:block">
      <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
        {d.docs.onThisPage}
      </p>
      <ul className="mt-4 space-y-0.5 border-l border-border">
        {DOC_SECTIONS.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 text-[13px] transition-colors",
                active === id
                  ? "border-accent font-medium text-accent"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              )}
            >
              {d.docs.nav[id]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
