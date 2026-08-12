"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Zone de dépôt décorative : la maquette ne lit aucun fichier, le clic
 * signale simplement au parent qu'un fichier « a été choisi ».
 */
export function FileDropzone({
  icon: Icon,
  title,
  hint,
  onPick,
  className,
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
  onPick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      className={cn(
        "flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center transition-colors hover:border-accent/40 hover:bg-accent-soft/40",
        className
      )}
    >
      <span className="grid size-10 place-items-center rounded-xl bg-card text-muted-foreground shadow-xs">
        <Icon className="size-4.5" />
      </span>
      <span className="text-[13px] font-medium text-foreground">{title}</span>
      {hint && <span className="text-[12px] text-muted-foreground">{hint}</span>}
    </button>
  );
}
