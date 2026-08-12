import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  delta,
  tone = "light",
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  /** Variation en pourcentage ; le signe pilote la couleur et la flèche. */
  delta?: number;
  tone?: "light" | "accent";
  className?: string;
}) {
  const accent = tone === "accent";
  const positive = (delta ?? 0) >= 0;

  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        // Violet littéral plutôt que `bg-accent` : en thème sombre l'accent
        // s'éclaircit et le texte blanc n'y passerait plus.
        accent
          ? "border-transparent bg-violet-600 text-white"
          : "border-border bg-card",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-lg",
            accent ? "bg-white/15" : "bg-accent-soft"
          )}
        >
          <Icon className={cn("size-4", accent ? "text-white" : "text-accent")} />
        </span>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
              accent
                ? "bg-white/15 text-white"
                : positive
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                  : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
            )}
          >
            {positive ? (
              <ArrowUpRight className="size-3" />
            ) : (
              <ArrowDownRight className="size-3" />
            )}
            {positive ? "+" : ""}
            {delta} %
          </span>
        )}
      </div>

      <p
        className={cn(
          "mt-5 text-[2rem] leading-none font-semibold tracking-[-0.03em]",
          accent ? "text-white" : "text-foreground"
        )}
      >
        {value}
      </p>
      <p
        className={cn(
          "mt-2 text-[13px] font-medium",
          accent ? "text-white/85" : "text-foreground"
        )}
      >
        {label}
      </p>
      {hint && (
        <p
          className={cn(
            "mt-0.5 text-[12px]",
            accent ? "text-white/60" : "text-muted-foreground"
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
