"use client";

import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";
import { SectionHeading } from "@/components/marketing/section-heading";

/** Une voix par public : la fondatrice e-commerce, puis le CTO. */
export function Testimonial() {
  const { d } = useI18n();
  const t = d.home.testimonials;

  return (
    <Panel className="mt-3 bg-accent-2-soft py-16 sm:mt-4 sm:py-20">
      <SectionHeading
        kicker={t.kicker}
        title={t.title1}
        titleAccent={t.titleAccent}
      />

      <div className="mt-12 grid gap-3 md:grid-cols-2">
        {t.items.map((item) => (
          <figure
            key={item.name}
            className="flex flex-col rounded-3xl bg-card p-7"
          >
            <span className="w-fit rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold tracking-wide text-accent-deep uppercase">
              {item.tag}
            </span>
            <blockquote className="mt-5 flex-1 text-[19px] leading-relaxed text-balance text-foreground">
              {item.quote}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-accent text-[13px] font-semibold text-accent-foreground">
                {item.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  {item.role}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Panel>
  );
}
