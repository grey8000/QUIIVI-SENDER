"use client";

import { ArrowRight, Check, Code2, Megaphone, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";

/**
 * Décor de chaque carte persona. Les libellés vivent dans les dictionnaires ;
 * ici on ne garde que ce qui n'est pas traduisible — icône, couleurs, lien.
 * L'ordre suit celui de `d.home.audiences.items` : e-commerce, marketing, dev.
 */
const decor: {
  icon: LucideIcon;
  href: string;
  card: string;
  chip: string;
  iconClass: string;
}[] = [
  {
    icon: ShoppingBag,
    href: "/signup",
    card: "bg-accent-soft",
    chip: "bg-card text-accent-deep",
    iconClass: "bg-accent text-accent-foreground",
  },
  {
    icon: Megaphone,
    href: "/signup",
    card: "bg-accent-2-soft",
    chip: "bg-card text-accent-2",
    iconClass: "bg-accent-2 text-white",
  },
  {
    icon: Code2,
    href: "/docs",
    card: "bg-surface",
    chip: "bg-card text-foreground",
    iconClass: "bg-ink text-white",
  },
];

export function Audiences() {
  const { d } = useI18n();
  const a = d.home.audiences;

  return (
    <Panel id="use-cases" className="mt-3 py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={a.kicker}
        title={a.title1}
        titleAccent={a.titleAccent}
        subtitle={a.subtitle}
      />

      <div className="mt-12 grid gap-3 lg:grid-cols-3">
        {a.items.map((item, index) => {
          const skin = decor[index];
          const Icon = skin.icon;

          return (
            <div
              key={item.tag}
              className={`flex flex-col rounded-3xl p-6 ${skin.card}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl ${skin.iconClass}`}
                >
                  <Icon className="size-4.5" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${skin.chip}`}
                >
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-balance text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] text-foreground"
                  >
                    <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-card">
                      <Check className="size-3 text-accent" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                href={skin.href}
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-accent-deep hover:underline"
              >
                {item.linkLabel}
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
