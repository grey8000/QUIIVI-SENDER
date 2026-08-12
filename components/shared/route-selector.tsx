"use client";

import { Check, Lock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PRICING, type MessageRoute, type MessageType } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

/**
 * Choix de la route sous forme de deux cartes radio. La premium se verrouille
 * d'elle-même en MMS : c'est la règle métier de la plateforme, autant la
 * montrer plutôt que de masquer l'option.
 */
export function RouteSelector({
  value,
  onChange,
  type,
  className,
}: {
  value: MessageRoute;
  onChange: (route: MessageRoute) => void;
  type: MessageType;
  className?: string;
}) {
  const { d, locale } = useI18n();
  const t = d.dash.campaigns.wizard.sending;
  const premiumLocked = type === "mms";

  const options = [
    {
      route: "standard" as const,
      label: t.routeStandard,
      hint: t.routeStandardHint,
      price: type === "mms" ? PRICING.mms : PRICING.smsStandard,
      locked: false,
    },
    {
      route: "premium" as const,
      label: t.routePremium,
      hint: premiumLocked ? t.routeLockedMms : t.routePremiumHint,
      price: PRICING.smsPremium,
      locked: premiumLocked,
    },
  ];

  return (
    <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {options.map((option) => {
        const active = value === option.route && !option.locked;

        return (
          <button
            key={option.route}
            type="button"
            disabled={option.locked}
            onClick={() => onChange(option.route)}
            className={cn(
              "flex flex-col rounded-xl border p-4 text-left transition-colors",
              option.locked
                ? "cursor-not-allowed border-border bg-muted/40 opacity-70"
                : "cursor-pointer",
              active
                ? "border-accent bg-accent-soft/50 ring-1 ring-accent/30"
                : !option.locked && "border-border hover:border-accent/40"
            )}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-semibold tracking-tight text-foreground">
                {option.label}
              </span>
              {option.locked ? (
                <Lock className="size-3.5 shrink-0 text-muted-foreground" />
              ) : (
                <span
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full border transition-colors",
                    active
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border"
                  )}
                >
                  {active && <Check className="size-2.5" />}
                </span>
              )}
            </span>

            <span className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
              {option.hint}
            </span>

            {!option.locked && (
              <span className="mt-3 font-mono text-[12px] text-foreground">
                {formatCurrency(option.price, locale, 3)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
