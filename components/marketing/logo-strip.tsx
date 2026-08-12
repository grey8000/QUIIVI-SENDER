"use client";

import { useI18n } from "@/lib/i18n";
import { Panel } from "@/components/marketing/panel";

const brands = [
  { name: "Maison Rivière", className: "text-[17px] font-semibold" },
  { name: "NORDLYS", className: "text-[13px] font-bold tracking-[0.3em]" },
  { name: "Cartelio", className: "text-[19px] font-bold tracking-tight" },
  { name: "bluewave", className: "text-[18px] font-medium lowercase" },
  { name: "ATELIER 12", className: "font-mono text-[13px] tracking-widest" },
  { name: "Fenix Labs", className: "text-[17px] font-semibold italic" },
];

export function LogoStrip() {
  const { d } = useI18n();

  return (
    <Panel className="mt-3 py-10 sm:mt-4">
      <p className="text-center text-[13px] font-medium text-muted-foreground">
        {d.home.trustedBy}
      </p>
      <div className="mt-7 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        {brands.map((brand, i) => (
          <div
            key={brand.name}
            className={
              i === 0
                ? "flex items-center justify-center"
                : "flex items-center justify-center lg:border-l lg:border-border"
            }
          >
            <span
              className={`text-foreground/40 transition-colors hover:text-foreground/70 ${brand.className}`}
            >
              {brand.name}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
