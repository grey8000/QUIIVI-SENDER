"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { MOCK_NOW, MOCK_NOW_MS, flows } from "@/lib/mock";
import type { SnippetOptions } from "@/lib/code-snippets";
import {
  SHORT_CODE,
  allowsPremium,
  allowsSenderId,
  type MessageRoute,
  type MessageType,
} from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { useToast } from "@/components/ui/toast";
import { PhonePreview } from "@/components/shared/phone-preview";
import { ActivityFeed, type FeedEntry } from "@/components/playground/activity-feed";
import { ComposeForm } from "@/components/playground/compose-form";
import { IntegrationPanel } from "@/components/playground/integration-panel";

export interface PlaygroundDraft {
  phone: string;
  type: MessageType;
  route: MessageRoute;
  senderId: string;
  flowId: string;
  body: string;
  imageUrl?: string;
}

export type DraftPatch =
  | Partial<PlaygroundDraft>
  | ((prev: PlaygroundDraft) => Partial<PlaygroundDraft>);

export interface PlaygroundProps {
  draft: PlaygroundDraft;
  update: (patch: DraftPatch) => void;
}

const INITIAL: PlaygroundDraft = {
  phone: "612840371",
  type: "sms",
  route: "standard",
  senderId: "",
  flowId: flows[0].id,
  body: "",
};

/** Délai avant que le statut d'un envoi de test se fige. */
const SETTLE_MS = 1500;

export function PlaygroundView() {
  const { d } = useI18n();
  const { toast } = useToast();
  const p = d.dash.playground;

  const [draft, setDraft] = useState<PlaygroundDraft>(INITIAL);
  const [entries, setEntries] = useState<FeedEntry[]>([]);
  const sent = useRef(0);
  const timers = useRef<number[]>([]);

  // Un statut qui se poserait après la sortie de page n'a plus personne à
  // informer : on annule les minuteries au démontage.
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  /**
   * Applique le patch puis fait respecter les règles métier : un MMS repasse
   * en standard, une route standard perd son sender ID, un SMS perd son image.
   */
  function update(patch: DraftPatch) {
    setDraft((prev) => {
      const next = {
        ...prev,
        ...(typeof patch === "function" ? patch(prev) : patch),
      };
      if (!allowsPremium(next.type)) next.route = "standard";
      if (!allowsSenderId(next.route)) next.senderId = "";
      if (next.type === "sms") next.imageUrl = undefined;
      return next;
    });
  }

  const to = `+33${draft.phone}`;
  const bodyOrPlaceholder =
    draft.body.trim() === "" ? p.form.bodyPlaceholder : draft.body;
  const canSend = draft.phone.length === 9;

  const options: SnippetOptions = {
    to,
    body: bodyOrPlaceholder,
    route: draft.route,
    type: draft.type,
    senderId: draft.senderId || undefined,
    imageUrl: draft.imageUrl ? "https://cdn.quiivi.com/mms/collection.jpg" : undefined,
  };

  function send() {
    sent.current += 1;
    const index = sent.current;
    const id = `msg_pg${String(index).padStart(3, "0")}`;
    // « 00 » dans le numéro : la règle de la maquette pour voir un échec.
    const fails = draft.phone.includes("00");

    setEntries((prev) => [
      {
        id,
        to,
        type: draft.type,
        route: draft.route,
        status: "pending",
        // Horloge figée : chaque envoi avance d'une minute plutôt que de lire
        // l'heure réelle, sinon la maquette se désynchroniserait d'elle-même.
        at: new Date(MOCK_NOW_MS + index * 60_000).toISOString(),
      },
      ...prev,
    ]);

    toast({
      title: p.activity.toast,
      description: p.activity.toastHint,
      variant: "success",
    });

    const timer = window.setTimeout(() => {
      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === id
            ? { ...entry, status: fails ? "failed" : "delivered" }
            : entry
        )
      );
    }, SETTLE_MS);
    timers.current.push(timer);
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={p.title} subtitle={p.subtitle} />

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <ComposeForm
            draft={draft}
            update={update}
            onSend={send}
            canSend={canSend}
          />
          <ActivityFeed entries={entries} onClear={() => setEntries([])} />
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={p.form.preview} />
            <div className="px-5 pb-6">
              <PhonePreview
                sender={draft.senderId || SHORT_CODE}
                body={bodyOrPlaceholder}
                imageUrl={draft.type === "mms" ? draft.imageUrl : undefined}
                at={MOCK_NOW}
              />
            </div>
          </Card>

          <IntegrationPanel options={options} />
        </div>
      </div>
    </div>
  );
}
