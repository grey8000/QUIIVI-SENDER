"use client";

import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { useI18n, type Locale } from "@/lib/i18n";
import { account } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { useToast } from "@/components/ui/toast";

export function ProfileView() {
  const { d, locale, setLocale } = useI18n();
  const { toast } = useToast();
  const t = d.dash.settings.profile;

  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [company, setCompany] = useState(account.company);
  const [phone, setPhone] = useState("+33 6 24 88 10 45");
  const [deleting, setDeleting] = useState(false);

  function save() {
    toast({ title: t.toast, description: t.toastHint, variant: "success" });
  }

  function confirmDelete() {
    setDeleting(false);
    toast({ title: t.danger.toast, description: t.danger.toastHint });
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader title={t.title} subtitle={t.hint} />

        <div className="space-y-5 px-5 pb-5">
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-[17px] font-semibold text-accent-foreground">
              {account.initials}
            </span>
            <div className="min-w-0">
              <Button variant="outline" size="sm">
                {t.avatarChange}
              </Button>
              <p className="mt-1.5 text-[12px] text-muted-foreground">
                {t.avatarHint}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.name} htmlFor="profile-name">
              <Input
                id="profile-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Field>
            <Field label={t.email} htmlFor="profile-email">
              <Input
                id="profile-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <Field label={t.company} htmlFor="profile-company">
              <Input
                id="profile-company"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
            </Field>
            <Field label={t.phone} htmlFor="profile-phone">
              <Input
                id="profile-phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="font-mono"
              />
            </Field>
          </div>

          <div className="flex justify-end">
            <Button onClick={save}>{t.save}</Button>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title={t.prefs.title} subtitle={t.prefs.hint} />

        <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
          {/* Le sélecteur n'est pas décoratif : il pilote la même langue que
              le bouton de la topbar. */}
          <Field label={t.prefs.language} htmlFor="profile-language">
            <Select
              id="profile-language"
              value={locale}
              onChange={(event) => setLocale(event.target.value as Locale)}
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
            </Select>
          </Field>

          <Field
            label={t.prefs.timezone}
            htmlFor="profile-timezone"
            hint={t.prefs.timezoneHint}
          >
            <Input
              id="profile-timezone"
              value={t.prefs.timezoneValue}
              readOnly
              className="cursor-not-allowed text-muted-foreground"
            />
          </Field>
        </div>
      </Card>

      <Card className="border-red-200 dark:border-red-500/25">
        <CardHeader title={t.danger.title} subtitle={t.danger.hint} />
        <div className="px-5 pb-5">
          <Button variant="danger" onClick={() => setDeleting(true)}>
            {t.danger.delete}
          </Button>
        </div>
      </Card>

      <Modal
        open={deleting}
        onClose={() => setDeleting(false)}
        title={t.danger.modalTitle}
        description={t.danger.modalDescription}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleting(false)}>
              {t.danger.cancel}
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              {t.danger.confirm}
            </Button>
          </>
        }
      >
        <Notice
          icon={TriangleAlert}
          tone="danger"
          title={t.danger.warningTitle}
        >
          {t.danger.warningBody}
        </Notice>
      </Modal>
    </div>
  );
}
