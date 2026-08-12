import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-[13px]",
  lg: "size-14 text-[17px]",
} as const;

/** Pastille d'initiales. `as="span"` pour l'imbriquer dans un bouton. */
export function Avatar({
  initials,
  size = "sm",
  tone = "muted",
  className,
}: {
  initials: string;
  size?: keyof typeof sizeClasses;
  tone?: "muted" | "accent";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
        sizeClasses[size],
        tone === "accent"
          ? "bg-accent text-accent-foreground"
          : "bg-muted text-muted-foreground",
        className
      )}
    >
      {initials}
    </span>
  );
}
