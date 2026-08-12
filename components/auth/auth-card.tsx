"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { SsoButtons } from "@/components/auth/sso-buttons";

export function AuthCard({
  badge,
  title,
  titleAccent,
  subtitle,
  switchLabel,
  switchLink,
  switchHref,
  children,
}: {
  badge?: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  switchLabel: string;
  switchLink: string;
  switchHref: string;
  children: React.ReactNode;
}) {
  const { d } = useI18n();

  return (
    <div className="w-full max-w-md">
      <div className="text-center">
        {badge && (
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-deep">
            <span className="size-1.5 rounded-full bg-accent" />
            {badge}
          </span>
        )}
        <h1 className="display-2 mt-4 text-balance text-foreground">
          {title} <span className="text-accent">{titleAccent}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      </div>

      <div className="mt-8 rounded-3xl bg-card p-6 shadow-[0_18px_60px_-30px_rgb(var(--foreground-rgb)/0.35)] sm:p-7">
        <SsoButtons />

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">
            {d.auth.divider}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        {children}
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {switchLabel}{" "}
        <Link
          href={switchHref}
          className="font-medium text-accent transition-colors hover:text-accent-deep"
        >
          {switchLink}
        </Link>
      </p>
    </div>
  );
}
