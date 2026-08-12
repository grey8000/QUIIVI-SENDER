import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutTone = "info" | "warning" | "tip";

const tones: Record<CalloutTone, { wrapper: string; icon: string }> = {
  info: { wrapper: "border-border bg-surface", icon: "text-muted-foreground" },
  warning: {
    wrapper: "border-amber-500/40 bg-amber-50",
    icon: "text-amber-600",
  },
  tip: { wrapper: "border-accent/40 bg-accent-soft", icon: "text-accent" },
};

const icons: Record<CalloutTone, typeof Info> = {
  info: Info,
  warning: AlertTriangle,
  tip: Lightbulb,
};

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: CalloutTone;
  title: string;
  children: React.ReactNode;
}) {
  const Icon = icons[tone];
  return (
    <div className={cn("flex gap-3 rounded-xl border p-4", tones[tone].wrapper)}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", tones[tone].icon)} />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {children}
        </p>
      </div>
    </div>
  );
}
