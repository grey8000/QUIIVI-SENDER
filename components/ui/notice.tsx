import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type NoticeTone = "info" | "neutral" | "warning" | "danger";

/** Classes littérales : les tons de règle métier ne passent pas par les tokens. */
const toneClasses: Record<NoticeTone, string> = {
  info: "border-accent/20 bg-accent-soft text-accent-deep",
  neutral: "border-border bg-muted/50 text-muted-foreground",
  warning:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
  danger:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-300",
};

export function Notice({
  icon: Icon,
  title,
  children,
  tone = "info",
  className,
}: {
  icon: LucideIcon;
  title: string;
  children?: React.ReactNode;
  tone?: NoticeTone;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-2.5 rounded-xl border p-3.5",
        toneClasses[tone],
        className
      )}
    >
      <Icon className="mt-px size-4 shrink-0" />
      <div className="min-w-0">
        <p className="text-[13px] font-medium">{title}</p>
        {children && (
          <p className="mt-1 text-[12.5px] leading-relaxed opacity-90">
            {children}
          </p>
        )}
      </div>
    </div>
  );
}
