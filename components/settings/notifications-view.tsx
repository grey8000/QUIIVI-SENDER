"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { account } from "@/lib/mock";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Select } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

/** Seuils proposés pour l'alerte de solde bas, en euros. */
const THRESHOLDS = [50, 100, 250, 500];

type PrefKey =
  | "campaignDone"
  | "deliveryFailed"
  | "lowBalance"
  | "weeklyReport"
  | "inboundReply"
  | "webhookFailing"
  | "keyCreated";

const EMAIL_ITEMS: PrefKey[] = [
  "campaignDone",
  "deliveryFailed",
  "lowBalance",
  "weeklyReport",
];

const ALERT_ITEMS: PrefKey[] = ["inboundReply", "webhookFailing", "keyCreated"];

const DEFAULTS: Record<PrefKey, boolean> = {
  campaignDone: true,
  deliveryFailed: true,
  lowBalance: true,
  weeklyReport: false,
  inboundReply: true,
  webhookFailing: true,
  keyCreated: false,
};

export function NotificationsView() {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const t = d.dash.settings.notifications;

  const [prefs, setPrefs] = useState(DEFAULTS);
  const [threshold, setThreshold] = useState(100);

  function toggle(key: PrefKey, value: boolean) {
    setPrefs((previous) => ({ ...previous, [key]: value }));
  }

  function row(key: PrefKey) {
    return (
      <div
        key={key}
        className="flex items-start justify-between gap-4 border-t border-border px-5 py-4 first:border-t-0"
      >
        <div className="min-w-0">
          <p className="text-[13.5px] font-medium text-foreground">
            {t.items[key]}
          </p>
          <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted-foreground">
            {t.items[`${key}Hint` as const]}
          </p>
        </div>
        <Switch
          checked={prefs[key]}
          onChange={(value) => toggle(key, value)}
          label={t.items[key]}
          className="mt-0.5"
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <CardHeader
          title={t.emailGroup}
          subtitle={t.emailGroupHint.replace("{email}", account.email)}
        />
        <div className="border-t border-border">
          {EMAIL_ITEMS.map(row)}

          {/* Le seuil n'a de sens que si l'alerte correspondante est active. */}
          {prefs.lowBalance && (
            <div className="border-t border-border bg-muted/30 px-5 py-4">
              <label
                htmlFor="balance-threshold"
                className="text-[13px] font-medium text-foreground"
              >
                {t.threshold}
              </label>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <Select
                  id="balance-threshold"
                  value={threshold}
                  onChange={(event) => setThreshold(Number(event.target.value))}
                  className="w-40"
                >
                  {THRESHOLDS.map((value) => (
                    <option key={value} value={value}>
                      {formatCurrency(value, locale, 0)}
                    </option>
                  ))}
                </Select>
                <p className="text-[12.5px] text-muted-foreground">
                  {t.thresholdHint}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader title={t.alertsGroup} subtitle={t.alertsGroupHint} />
        <div className="border-t border-border">{ALERT_ITEMS.map(row)}</div>
      </Card>

      <div className="flex justify-end">
        <Button
          onClick={() =>
            toast({ title: t.toast, description: t.toastHint, variant: "success" })
          }
        >
          {t.save}
        </Button>
      </div>
    </div>
  );
}
