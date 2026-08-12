"use client";

import { Inbox, Lock, MessageSquareOff } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { flows, getApiKey, getFlow } from "@/lib/mock";
import {
  SHORT_CODE,
  allowsReplies,
  allowsSenderId,
  type MessageRoute,
} from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { RouteSelector } from "@/components/shared/route-selector";
import type { StepProps } from "@/components/campaigns/wizard/campaign-wizard";

export function SendingStep({ draft, update }: StepProps) {
  const { d } = useI18n();
  const t = d.dash.campaigns.wizard.sending;

  const flow = getFlow(draft.flowId);
  const apiKey = flow ? getApiKey(flow.apiKeyId) : undefined;
  const senderAllowed = allowsSenderId(draft.route);
  const replies = allowsReplies(draft.type, draft.route);

  return (
    <Card>
      <CardHeader title={t.title} subtitle={t.hint} />

      <div className="space-y-5 px-5 pb-5">
        <RouteSelector
          value={draft.route}
          onChange={(route: MessageRoute) => update({ route })}
          type={draft.type}
        />

        {senderAllowed ? (
          <Field
            label={t.senderId}
            htmlFor="wizard-sender"
            hint={t.senderIdHint}
          >
            <Input
              id="wizard-sender"
              value={draft.senderId}
              onChange={(event) =>
                update({ senderId: event.target.value.toUpperCase() })
              }
              placeholder="MAISONRIV"
              maxLength={11}
              className="font-mono"
            />
          </Field>
        ) : (
          // Le champ n'est pas grisé mais remplacé : en standard, l'expéditeur
          // n'est pas un réglage, c'est le short code mutualisé.
          <Notice
            icon={Lock}
            tone="neutral"
            title={t.senderIdLocked.replace("{code}", SHORT_CODE)}
          >
            {t.senderIdLockedHint}
          </Notice>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.flow} htmlFor="wizard-flow" hint={t.flowHint}>
            <Select
              id="wizard-flow"
              value={draft.flowId}
              onChange={(event) => update({ flowId: event.target.value })}
            >
              {flows.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field label={t.apiKey} htmlFor="wizard-key">
            <Input
              id="wizard-key"
              value={apiKey?.masked ?? ""}
              readOnly
              className="cursor-not-allowed font-mono text-muted-foreground"
            />
          </Field>
        </div>

        <Notice
          icon={replies ? Inbox : MessageSquareOff}
          tone={replies ? "info" : "warning"}
          title={replies ? t.repliesOn : t.repliesOff}
        >
          {replies ? t.repliesOnBody : t.repliesOffBody}
        </Notice>
      </div>
    </Card>
  );
}
