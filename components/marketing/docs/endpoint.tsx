import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

const methodTones: Record<string, string> = {
  GET: "bg-emerald-600 text-white",
  POST: "bg-accent text-accent-foreground",
  DELETE: "bg-red-600 text-white",
};

export function Endpoint({
  method,
  path,
  className,
}: {
  method: "GET" | "POST" | "DELETE";
  path: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card py-2 pr-2 pl-2.5",
        className
      )}
    >
      <span
        className={cn(
          "rounded-md px-2 py-1 font-mono text-[11px] font-semibold tracking-wider",
          methodTones[method]
        )}
      >
        {method}
      </span>
      <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-foreground">
        {path}
      </code>
      <CopyButton value={path} tone="light" />
    </div>
  );
}
