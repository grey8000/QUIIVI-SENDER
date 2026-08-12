import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bloc de contenu du dashboard : même arrondi que les panneaux de la vitrine. */
export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  actionHref,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: string;
  actionHref?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 px-5 pt-5 pb-4",
        className
      )}
    >
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-[13px] text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {action && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-accent transition-colors hover:text-accent-deep"
        >
          {action}
          <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
