"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { useI18n } from "@/lib/i18n";

const toneClasses = {
  light: "text-muted-foreground hover:bg-muted hover:text-foreground",
  dark: "text-zinc-400 hover:bg-white/10 hover:text-zinc-100",
};

export function CopyButton({
  value,
  tone = "dark",
  className,
}: {
  value: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const { d } = useI18n();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // clipboard unavailable in some contexts — this is a mockup anyway
    }
    setCopied(true);
    toast({ title: d.common.copied, variant: "success" });
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={d.common.copy}
      className={cn(
        "inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors",
        toneClasses[tone],
        className
      )}
    >
      {copied ? (
        <Check
          className={cn(
            "size-3.5",
            tone === "dark" ? "text-emerald-400" : "text-emerald-600"
          )}
        />
      ) : (
        <Copy className="size-3.5" />
      )}
    </button>
  );
}
