"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  KeyRound,
  Megaphone,
  TerminalSquare,
  Upload,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function QuickActions() {
  const { d } = useI18n();
  const a = d.dash.overview.actions;

  const actions: {
    icon: LucideIcon;
    title: string;
    description: string;
    href: string;
  }[] = [
    {
      icon: TerminalSquare,
      title: a.playground,
      description: a.playgroundHint,
      href: "/playground",
    },
    {
      icon: Megaphone,
      title: a.campaign,
      description: a.campaignHint,
      href: "/campaigns/new",
    },
    {
      icon: Upload,
      title: a.contacts,
      description: a.contactsHint,
      href: "/contacts",
    },
    {
      icon: KeyRound,
      title: a.apiKey,
      description: a.apiKeyHint,
      href: "/api-keys",
    },
  ];

  return (
    <section>
      <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
        {a.title}
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map(({ icon: Icon, title, description, href }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/40 hover:bg-accent-soft/40"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent-soft">
                <Icon className="size-4 text-accent" />
              </span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-accent" />
            </div>
            <p className="mt-4 text-[13px] font-medium text-foreground">
              {title}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
