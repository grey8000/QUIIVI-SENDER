import { cn } from "@/lib/utils";

export interface ProgressSegment {
  key: string;
  value: number;
  /** Classe littérale : Tailwind ne génère pas `bg-${x}-500`. */
  className: string;
}

/**
 * Barre empilée : chaque segment occupe sa part de `total`. Le reste de la
 * barre est le fond, ce qui rend visible ce qui n'est pas encore parti.
 */
export function ProgressBar({
  segments,
  total,
  size = "md",
  className,
}: {
  segments: ProgressSegment[];
  total: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const safeTotal = Math.max(total, 1);

  return (
    <div
      className={cn(
        "flex w-full overflow-hidden rounded-full bg-muted",
        size === "sm" ? "h-1.5" : "h-2.5",
        className
      )}
    >
      {segments.map((segment) =>
        segment.value > 0 ? (
          <span
            key={segment.key}
            className={segment.className}
            style={{ width: `${(segment.value / safeTotal) * 100}%` }}
          />
        ) : null
      )}
    </div>
  );
}

export function ProgressLegend({
  items,
  className,
}: {
  items: { key: string; label: string; value: string; className: string }[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}>
      {items.map((item) => (
        <span key={item.key} className="flex items-center gap-1.5">
          <span className={cn("size-2 rounded-full", item.className)} />
          <span className="text-[12.5px] text-muted-foreground">
            {item.label}
          </span>
          <span className="text-[12.5px] font-medium text-foreground">
            {item.value}
          </span>
        </span>
      ))}
    </div>
  );
}
