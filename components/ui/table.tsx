import { cn } from "@/lib/utils";

/**
 * Primitives de table du dashboard. Le padding latéral vient de
 * `first:pl-5 / last:pr-5` : les cellules n'ont donc pas à connaître leur
 * position, et une colonne ajoutée plus tard reste alignée toute seule.
 */
export function TableWrap({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("overflow-x-auto", className)}>{children}</div>;
}

export function Table({
  minWidth = "min-w-[58rem]",
  children,
}: {
  minWidth?: string;
  children: React.ReactNode;
}) {
  return <table className={cn("w-full", minWidth)}>{children}</table>;
}

export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead>
      <tr className="border-y border-border bg-muted/40">{children}</tr>
    </thead>
  );
}

export function TH({
  align = "left",
  className,
  children,
}: {
  align?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <th
      className={cn(
        "px-3 py-2.5 text-[11px] font-medium whitespace-nowrap text-muted-foreground first:pl-5 last:pr-5",
        align === "right" ? "text-right" : "text-left",
        className
      )}
    >
      {children}
    </th>
  );
}

export function TBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-border">{children}</tbody>;
}

export function TR({
  onClick,
  className,
  children,
}: {
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        "transition-colors hover:bg-muted/40",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TD({
  align = "left",
  className,
  children,
}: {
  align?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <td
      className={cn(
        "px-3 py-3 text-[13px] text-foreground first:pl-5 last:pr-5",
        align === "right" ? "text-right" : "text-left",
        className
      )}
    >
      {children}
    </td>
  );
}
