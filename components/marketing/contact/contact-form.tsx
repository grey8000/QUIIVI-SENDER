"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";

const SUBJECT_KEYS = [
  "sales",
  "volumeQuote",
  "support",
  "billing",
  "partnership",
  "other",
] as const;

const VOLUME_KEYS = ["small", "medium", "large", "xlarge", "unknown"] as const;

export type SubjectKey = (typeof SUBJECT_KEYS)[number];
export type VolumeKey = (typeof VOLUME_KEYS)[number];

/** Pré-remplissage déclenché depuis une autre section ; `nonce` rejoue l'effet. */
export interface ContactPreset {
  subject: SubjectKey;
  volume: VolumeKey;
  nonce: number;
}

export function ContactForm({ preset }: { preset?: ContactPreset }) {
  const { d } = useI18n();
  const f = d.contact.form;
  const [sent, setSent] = useState(false);
  const [subject, setSubject] = useState<SubjectKey>("sales");
  const [volume, setVolume] = useState<VolumeKey>("small");
  const [appliedNonce, setAppliedNonce] = useState(0);

  // Ajustement d'état pendant le rendu quand la prop change (React n'a rien à
  // synchroniser avec l'extérieur, donc pas d'effet ici).
  if (preset && preset.nonce !== appliedNonce) {
    setAppliedNonce(preset.nonce);
    setSubject(preset.subject);
    setVolume(preset.volume);
    setSent(false);
  }

  return (
    <div
      id="contact-form"
      className="scroll-mt-24 rounded-3xl bg-surface p-6 sm:p-8"
    >
      {sent ? (
        <div className="flex flex-col items-center py-14 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft">
            <Check className="size-6 text-accent" />
          </span>
          <h2 className="mt-5 display-3 text-foreground">
            {f.successTitle}
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {f.successBody}
          </p>
          <Button
            variant="outline"
            className="mt-7 rounded-full"
            onClick={() => setSent(false)}
          >
            {f.successAgain}
          </Button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <h2 className="display-3 text-foreground">
            {f.title}
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field label={f.name} htmlFor="contact-name">
              <Input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                placeholder={f.namePlaceholder}
              />
            </Field>
            <Field label={f.email} htmlFor="contact-email">
              <Input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={f.emailPlaceholder}
              />
            </Field>
            <Field label={f.company} htmlFor="contact-company">
              <Input
                id="contact-company"
                name="company"
                autoComplete="organization"
                placeholder={f.companyPlaceholder}
              />
            </Field>
            <Field label={f.subject} htmlFor="contact-subject">
              <Select
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(event) =>
                  setSubject(event.target.value as SubjectKey)
                }
              >
                {SUBJECT_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {f.subjects[key]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label={f.volume}
              htmlFor="contact-volume"
              className="sm:col-span-2"
            >
              <Select
                id="contact-volume"
                name="volume"
                value={volume}
                onChange={(event) => setVolume(event.target.value as VolumeKey)}
              >
                {VOLUME_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {f.volumes[key]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label={f.message}
              htmlFor="contact-message"
              className="sm:col-span-2"
            >
              <Textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder={f.messagePlaceholder}
              />
            </Field>
          </div>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              {f.consent}
            </p>
            <Button type="submit" size="lg" className="rounded-full px-6">
              {f.submit}
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
