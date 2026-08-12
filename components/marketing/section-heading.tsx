import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  titleAccent,
  subtitle,
  align = "center",
  tone = "light",
}: {
  kicker: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <span
        className={cn(
          "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
          dark ? "bg-white/10 text-zinc-300" : "bg-accent-soft text-accent-deep"
        )}
      >
        {kicker}
      </span>
      <h2
        className={cn(
          "display-2 mt-5 text-balance",
          dark ? "text-white" : "text-foreground"
        )}
      >
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className={dark ? "text-violet-300" : "text-accent"}>
              {titleAccent}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-xl text-[17px] leading-relaxed",
            dark ? "text-zinc-400" : "text-muted-foreground",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
