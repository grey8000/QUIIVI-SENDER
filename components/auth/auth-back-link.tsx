"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export function AuthBackLink({ children }: { children?: React.ReactNode }) {
  const { d } = useI18n();

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
      aria-label={d.auth.backToSite}
    >
      {children}
      <span className="hidden sm:inline">{d.auth.backToSite}</span>
    </Link>
  );
}
