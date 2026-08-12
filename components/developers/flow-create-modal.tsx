"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { apiKeys } from "@/lib/mock";
import { SHORT_CODE, allowsSenderId, type MessageRoute } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { useToast } from "@/components/ui/toast";
import { RouteSelector } from "@/components/shared/route-selector";

/**
 * Création d'un flux. Le champ expéditeur n'apparaît qu'en premium : c'est la
 * seule route qui accepte un sender ID.
 */
export function FlowCreateModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { d } = useI18n();
  const { toast } = useToast();
  const t = d.dash.flows.create;
  const s = d.dash.campaigns.wizard.sending;

  const [name, setName] = useState("");
  const [apiKeyId, setApiKeyId] = useState(apiKeys[0].id);
  const [route, setRoute] = useState<MessageRoute>("standard");
  const [senderId, setSenderId] = useState("");

  const senderAllowed = allowsSenderId(route);
  const valid =
    name.trim().length >= 3 && (!senderAllowed || senderId.trim().length >= 3);

  function submit() {
    toast({ title: t.toast, description: t.toastHint, variant: "success" });
    close();
  }

  /** Le formulaire repart vierge : la modale n'a pas de mémoire. */
  function close() {
    setName("");
    setApiKeyId(apiKeys[0].id);
    setRoute("standard");
    setSenderId("");
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={t.title}
      description={t.description}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={close}>
            {t.cancel}
          </Button>
          <Button onClick={submit} disabled={!valid}>
            {t.submit}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <Field label={t.name} htmlFor="flow-name">
          <Input
            id="flow-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t.namePlaceholder}
          />
        </Field>

        <Field label={t.apiKey} htmlFor="flow-key" hint={t.apiKeyHint}>
          <Select
            id="flow-key"
            value={apiKeyId}
            onChange={(event) => setApiKeyId(event.target.value)}
          >
            {apiKeys.map((key) => (
              <option key={key.id} value={key.id}>
                {key.name} · {key.masked}
              </option>
            ))}
          </Select>
        </Field>

        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-foreground">
            {t.route}
          </span>
          {/* Un flux ne transporte pas que du MMS : les deux routes restent
              ouvertes, d'où le `type="sms"`. */}
          <RouteSelector value={route} onChange={setRoute} type="sms" />
        </div>

        {senderAllowed ? (
          <Field label={s.senderId} htmlFor="flow-sender" hint={s.senderIdHint}>
            <Input
              id="flow-sender"
              value={senderId}
              onChange={(event) => setSenderId(event.target.value.toUpperCase())}
              placeholder="MAISONRIV"
              maxLength={11}
              className="font-mono"
            />
          </Field>
        ) : (
          <Notice
            icon={Lock}
            tone="neutral"
            title={s.senderIdLocked.replace("{code}", SHORT_CODE)}
          >
            {s.senderIdLockedHint}
          </Notice>
        )}
      </div>
    </Modal>
  );
}
