"use client";

import { useI18n } from "@/lib/i18n";

const cardTones = [
  "bg-accent text-white",
  "bg-card text-foreground",
  "bg-accent-2-soft text-foreground",
  "bg-card text-foreground",
];

const labelTones = [
  "text-white/70",
  "text-muted-foreground",
  "text-foreground/60",
  "text-muted-foreground",
];

export function StatsBand() {
  const { d } = useI18n();
  const stats = [
    d.home.stats.delivery,
    d.home.stats.countries,
    d.home.stats.latency,
    d.home.stats.uptime,
  ];

  return (
    <section className="mx-auto mt-3 grid max-w-[74rem] gap-3 sm:mt-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`rounded-3xl px-7 py-8 ${cardTones[i]}`}
        >
          <p className="text-[2.75rem] leading-none font-semibold tracking-[-0.03em]">
            {stat.value}
          </p>
          <p className={`mt-3 text-[13px] leading-snug ${labelTones[i]}`}>
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
}
