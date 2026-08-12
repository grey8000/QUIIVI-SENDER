"use client";

import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { ApiKeyPermission } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Field, Input, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { useToast } from "@/components/ui/toast";

const PERMISSIONS: ApiKeyPermission[] = ["full", "sending", "readonly"];

const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";

/**
 * Clé factice tirée au clic — jamais au render, sinon le serveur et le client
 * afficheraient deux valeurs différentes.
 */
function generateKey(): string {
  let secret = "";
  for (let index = 0; index < 32; index += 1) {
    secret += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return `qvi_live_${secret}`;
}

export function ApiKeyCreateModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { d } = useI18n();
  const { toast } = useToast();
  const t = d.dash.apiKeys.create;

  const [name, setName] = useState("");
  const [permission, setPermission] = useState<ApiKeyPermission>("sending");
  /** Non vide = la clé est générée, la modale passe au second temps. */
  const [secret, setSecret] = useState("");

  function submit() {
    setSecret(generateKey());
    toast({ title: t.toast, description: t.toastHint, variant: "success" });
  }

  function close() {
    setName("");
    setPermission("sending");
    setSecret("");
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={secret ? t.doneTitle : t.title}
      description={secret ? t.doneDescription : t.description}
      footer={
        secret ? (
          <Button onClick={close}>{t.done}</Button>
        ) : (
          <>
            <Button variant="ghost" onClick={close}>
              {t.cancel}
            </Button>
            <Button onClick={submit} disabled={name.trim().length < 3}>
              {t.submit}
            </Button>
          </>
        )
      }
    >
      {secret ? (
        <div className="space-y-4">
          <div>
            <p className="text-[13px] font-medium text-foreground">
              {t.keyLabel}
            </p>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-border bg-muted/50 py-2 pr-2 pl-3">
              <code className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-foreground">
                {secret}
              </code>
              <CopyButton value={secret} tone="light" />
            </div>
          </div>

          <Notice icon={TriangleAlert} tone="warning" title={t.warningTitle}>
            {t.warningBody}
          </Notice>
        </div>
      ) : (
        <div className="space-y-5">
          <Field label={t.name} htmlFor="key-name">
            <Input
              id="key-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t.namePlaceholder}
            />
          </Field>

          <Field
            label={t.permission}
            htmlFor="key-permission"
            hint={d.dash.apiKeys.permissionHint[permission]}
          >
            <Select
              id="key-permission"
              value={permission}
              onChange={(event) =>
                setPermission(event.target.value as ApiKeyPermission)
              }
            >
              {PERMISSIONS.map((value) => (
                <option key={value} value={value}>
                  {d.dash.apiKeys.permission[value]}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      )}
    </Modal>
  );
}
