"use client";

import { useI18n } from "@/lib/i18n";
import { GithubMark, GoogleMark } from "@/components/auth/brand-marks";

export function SsoButtons() {
  const { d } = useI18n();
  const a = d.auth;

  const providers = [
    { label: a.ssoGithub, Mark: GithubMark },
    { label: a.ssoGoogle, Mark: GoogleMark },
  ];

  return (
    <div className="grid gap-2.5">
      {providers.map(({ label, Mark }) => (
        <button
          key={label}
          type="button"
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-border bg-card text-sm font-medium text-foreground shadow-xs transition-colors outline-offset-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Mark className="size-4" />
          {label}
        </button>
      ))}
    </div>
  );
}
