"use client";

import { cn } from "@/lib/utils";

/** Interrupteur piloté par le parent — pas d'état interne. */
export function Switch({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Lu par les lecteurs d'écran quand aucun texte n'accompagne le bouton. */
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
        checked ? "bg-accent" : "bg-border",
        className
      )}
    >
      <span
        className={cn(
          "inline-block size-4.5 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-[1.15rem]" : "translate-x-[0.185rem]"
        )}
      />
    </button>
  );
}
