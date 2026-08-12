"use client";

import Link from "next/link";
import { BookOpen, LifeBuoy, Mail, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function ContactCards() {
  const { d } = useI18n();
  const c = d.contact.cards;

  const cards = [
    { icon: Mail, data: c.sales, href: "mailto:sales@quiivi.com" },
    { icon: LifeBuoy, data: c.support, href: "mailto:support@quiivi.com" },
    { icon: BookOpen, data: c.docs, href: "/docs" },
    { icon: MapPin, data: c.office, href: null },
  ];

  return (
    <div className="space-y-3">
      {cards.map(({ icon: Icon, data, href }) => {
        const content = (
          <>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft">
              <Icon className="size-4 text-accent" />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-medium text-muted-foreground">
                {data.title}
              </span>
              <span className="mt-1.5 block text-sm font-medium break-words text-foreground">
                {data.value}
              </span>
              <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">
                {data.description}
              </span>
            </span>
          </>
        );

        const className =
          "flex gap-3.5 rounded-2xl bg-surface p-5 transition-colors";

        return href ? (
          <Link
            key={data.title}
            href={href}
            className={`${className} hover:bg-accent-soft`}
          >
            {content}
          </Link>
        ) : (
          <div key={data.title} className={className}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
