import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  size = "md",
  tone = "light",
  className,
}: {
  href?: string;
  size?: "md" | "lg";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid place-items-center rounded-md font-bold",
          dark ? "bg-white text-ink" : "bg-foreground text-background",
          size === "lg" ? "size-8 rounded-lg text-base" : "size-6.5 text-[13px]"
        )}
      >
        Q
      </span>
      <span
        className={cn(
          "flex items-baseline gap-1.5 tracking-tight",
          size === "lg" ? "text-xl" : "text-[16px]"
        )}
      >
        <span
          className={cn("font-semibold", dark ? "text-white" : "text-foreground")}
        >
          QUIIVI
        </span>
        <span
          className={cn(
            "font-medium tracking-[0.12em]",
            dark ? "text-zinc-400" : "text-muted-foreground",
            size === "lg" ? "text-sm" : "text-[11px]"
          )}
        >
          SENDER
        </span>
      </span>
    </Link>
  );
}
