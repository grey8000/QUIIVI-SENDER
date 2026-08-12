"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useCredits } from "@/lib/credits";
import { useI18n } from "@/lib/i18n";
import { PRICING } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

export function CreditsWidget() {
  const { d, locale } = useI18n();
  // Le solde vient du contexte, pas du mock : une recharge doit se voir ici
  // aussi, sinon la sidebar contredit la page de facturation.
  const { balance } = useCredits();
  const smsLeft = Math.floor(balance / PRICING.smsStandard);

  return (
    <div className="rounded-xl border border-border bg-card p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-muted-foreground">
          {d.dash.credits.label}
        </span>
        <Link
          href="/settings/billing"
          className="inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label={d.dash.credits.topUp}
        >
          <Plus className="size-3.5" />
        </Link>
      </div>
      <p className="mt-1.5 text-lg font-semibold tracking-tight text-foreground">
        {formatCurrency(balance, locale)}
      </p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">
        {d.dash.credits.hint.replace("{n}", formatNumber(smsLeft, locale))}
      </p>
    </div>
  );
}
