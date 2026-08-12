"use client";

import { useI18n, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const locales: Locale[] = ["fr", "en"];

export function LanguageToggle({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const { locale, setLocale } = useI18n();
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex items-center rounded-full border p-0.5",
        dark ? "border-white/15 bg-white/5" : "border-border",
        className
      )}
    >
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={cn(
            "cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors",
            locale === l
              ? dark
                ? "bg-white text-ink"
                : "bg-foreground text-background"
              : dark
                ? "text-zinc-400 hover:text-white"
                : "text-muted-foreground hover:text-foreground"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
