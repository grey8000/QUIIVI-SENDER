"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { allowsPremium, allowsSenderId, type MessageRoute, type MessageType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Stepper } from "@/components/ui/stepper";
import { useToast } from "@/components/ui/toast";
import { AudienceStep } from "@/components/campaigns/wizard/audience-step";
import { MessageStep } from "@/components/campaigns/wizard/message-step";
import { SendingStep } from "@/components/campaigns/wizard/sending-step";
import { ScheduleStep } from "@/components/campaigns/wizard/schedule-step";
import { ReviewStep } from "@/components/campaigns/wizard/review-step";
import { DoneStep } from "@/components/campaigns/wizard/done-step";

/** Brouillon manipulé par les cinq étapes ; rien n'est persisté. */
export interface CampaignDraft {
  audienceMode: "lists" | "file";
  listIds: string[];
  fileImported: boolean;
  templateId: string;
  type: MessageType;
  body: string;
  imageUrl?: string;
  route: MessageRoute;
  senderId: string;
  flowId: string;
  schedule: "now" | "later";
  date: string;
  time: string;
}

const INITIAL: CampaignDraft = {
  audienceMode: "lists",
  listIds: [],
  fileImported: false,
  templateId: "",
  type: "sms",
  body: "",
  imageUrl: undefined,
  route: "standard",
  senderId: "",
  flowId: "flow_marketing",
  schedule: "now",
  // Dates figées comme le reste de la maquette : jamais `new Date()`.
  date: "2026-08-20",
  time: "10:00",
};

/**
 * Une étape modifie le brouillon soit avec un patch, soit avec une fonction
 * du brouillon précédent — indispensable dès qu'on coche plusieurs cases
 * d'affilée : un patch calculé au rendu écraserait le clic précédent.
 */
export type DraftPatch =
  | Partial<CampaignDraft>
  | ((prev: CampaignDraft) => Partial<CampaignDraft>);

export interface StepProps {
  draft: CampaignDraft;
  update: (patch: DraftPatch) => void;
}

const STEP_COUNT = 5;

export function CampaignWizard() {
  const { d } = useI18n();
  const { toast } = useToast();
  const w = d.dash.campaigns.wizard;

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(INITIAL);
  const [done, setDone] = useState(false);

  /** Applique une modification partielle en gardant les règles métier vraies. */
  function update(patch: DraftPatch) {
    setDraft((prev) => {
      const next = {
        ...prev,
        ...(typeof patch === "function" ? patch(prev) : patch),
      };

      // Un MMS ne part jamais en premium : la route et le sender ID suivent.
      if (!allowsPremium(next.type)) next.route = "standard";
      if (!allowsSenderId(next.route)) next.senderId = "";
      // Un SMS ne porte pas d'image.
      if (next.type === "sms") next.imageUrl = undefined;

      return next;
    });
  }

  const steps = [
    w.steps.audience,
    w.steps.message,
    w.steps.sending,
    w.steps.schedule,
    w.steps.review,
  ];

  /** Chaque étape verrouille la suivante tant qu'elle n'est pas remplie. */
  const canContinue = (() => {
    if (step === 0) {
      return draft.audienceMode === "file"
        ? draft.fileImported
        : draft.listIds.length > 0;
    }
    if (step === 1) return draft.body.trim() !== "";
    if (step === 2) {
      return draft.route === "standard" || draft.senderId.trim().length >= 3;
    }
    return true;
  })();

  function launch() {
    const scheduled = draft.schedule === "later";
    toast({
      title: scheduled ? w.review.toastScheduled : w.review.toast,
      description: w.review.toastHint,
      variant: "success",
    });
    setDone(true);
  }

  if (done) {
    return <DoneStep scheduled={draft.schedule === "later"} />;
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {w.back}
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
          {w.title}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{w.subtitle}</p>
      </div>

      <Card className="p-4 sm:p-5">
        <Stepper steps={steps} current={step} />
      </Card>

      {step === 0 && <AudienceStep draft={draft} update={update} />}
      {step === 1 && <MessageStep draft={draft} update={update} />}
      {step === 2 && <SendingStep draft={draft} update={update} />}
      {step === 3 && <ScheduleStep draft={draft} update={update} />}
      {step === 4 && <ReviewStep draft={draft} onEdit={setStep} />}

      <div className="flex items-center justify-between gap-2">
        <Button
          variant="ghost"
          onClick={() => (step === 0 ? undefined : setStep(step - 1))}
          href={step === 0 ? "/campaigns" : undefined}
        >
          {step === 0 ? w.cancel : w.previous}
        </Button>

        {step === STEP_COUNT - 1 ? (
          <Button onClick={launch}>
            {draft.schedule === "later" ? w.review.schedule : w.review.launch}
          </Button>
        ) : (
          <Button onClick={() => setStep(step + 1)} disabled={!canContinue}>
            {w.next}
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
