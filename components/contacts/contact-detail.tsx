"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileWarning, MessageSquareOff, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  contactMessages,
  fullName,
  getContact,
  getContactList,
  initialsOf,
} from "@/lib/mock";
import { cn, formatDate, formatDateTime, formatRelative } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import { Switch } from "@/components/ui/switch";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { TypeChip } from "@/components/shared/message-chips";

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-[12.5px] text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right text-[12.5px] font-medium text-foreground">
        {children}
      </dd>
    </div>
  );
}

export function ContactDetail({ id }: { id: string }) {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const t = d.dash.contacts.detail;
  const contact = getContact(id);

  // L'abonnement est le seul champ modifiable de la maquette : il vit en state
  // local et repart de la valeur mockée à chaque chargement.
  const [subscribed, setSubscribed] = useState(contact?.subscribed ?? true);

  if (!contact) {
    return (
      <div className="mx-auto max-w-[80rem]">
        <Card>
          <EmptyState
            icon={FileWarning}
            title={t.notFoundTitle}
            body={t.notFoundBody}
            action={t.notFoundAction}
            actionHref="/contacts"
          />
        </Card>
      </div>
    );
  }

  const history = contactMessages(contact.id);

  function toggle(next: boolean) {
    setSubscribed(next);
    toast({
      title: next ? t.subscribedToast : t.unsubscribedToast,
      variant: next ? "success" : "default",
    });
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-5">
      <Link
        href="/contacts"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        {t.back}
      </Link>

      <div className="flex flex-wrap items-center gap-4">
        <Avatar initials={initialsOf(contact)} size="lg" tone="accent" />
        <div className="min-w-0">
          <h1 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
            {fullName(contact)}
          </h1>
          <p className="mt-0.5 font-mono text-[13px] text-muted-foreground">
            {contact.phone}
          </p>
        </div>
        <Button variant="outline" size="sm" href="/playground" className="sm:ml-auto">
          <Send className="size-3.5" />
          {t.send}
        </Button>
      </div>

      {/* `min-w-0` : sans ça, la colonne implicite s'aligne sur le max-content
          de la table d'historique et déborde horizontalement sous `lg`. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <Card className="overflow-hidden">
            <CardHeader title={t.history} subtitle={t.historyHint} />
            {history.length > 0 ? (
              <TableWrap>
                <Table minWidth="min-w-[34rem]">
                  <THead>
                    <TH>{d.dash.messages.columns.status}</TH>
                    <TH>{d.dash.messages.columns.message}</TH>
                    <TH>{d.dash.messages.columns.type}</TH>
                    <TH align="right">{d.dash.messages.columns.date}</TH>
                  </THead>
                  <TBody>
                    {history.map((message) => (
                      <TR key={message.id}>
                        <TD>
                          <StatusBadge status={message.status} dot />
                        </TD>
                        <TD className="max-w-[16rem] truncate text-muted-foreground">
                          {message.body}
                        </TD>
                        <TD>
                          <TypeChip type={message.type} />
                        </TD>
                        <TD
                          align="right"
                          className="whitespace-nowrap text-muted-foreground"
                        >
                          {formatRelative(message.createdAt, locale)}
                        </TD>
                      </TR>
                    ))}
                  </TBody>
                </Table>
              </TableWrap>
            ) : (
              <EmptyState
                icon={MessageSquareOff}
                title={t.emptyHistory}
                className="py-10"
              />
            )}
          </Card>

          <Card>
            <CardHeader title={t.subscription} />
            <div className="flex items-start gap-4 px-5 pb-5">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-foreground">
                  {subscribed
                    ? d.dash.contacts.subscribed
                    : d.dash.contacts.unsubscribed}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  {subscribed ? t.subscriptionOn : t.subscriptionOff}
                </p>
              </div>
              <Switch
                checked={subscribed}
                onChange={toggle}
                label={t.subscription}
              />
            </div>
          </Card>
        </div>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={t.attributes} />
            <dl className="divide-y divide-border px-5 pb-4">
              <InfoRow label={t.fields.id}>
                <span className="font-mono">{contact.id}</span>
              </InfoRow>
              <InfoRow label={t.fields.phone}>
                <span className="font-mono">{contact.phone}</span>
              </InfoRow>
              <InfoRow label={t.fields.email}>{contact.email ?? "—"}</InfoRow>
              <InfoRow label={t.fields.city}>{contact.city ?? "—"}</InfoRow>
              <InfoRow label={t.fields.messages}>{contact.messagesSent}</InfoRow>
              <InfoRow label={t.fields.createdAt}>
                {formatDate(contact.createdAt, locale)}
              </InfoRow>
              <InfoRow label={t.fields.lastMessageAt}>
                {contact.lastMessageAt
                  ? formatDateTime(contact.lastMessageAt, locale)
                  : t.never}
              </InfoRow>
            </dl>
          </Card>

          <Card>
            <CardHeader title={t.lists} />
            <div className="px-5 pb-5">
              {contact.listIds.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {contact.listIds.map((listId) => {
                    const list = getContactList(listId);
                    if (!list) return null;

                    return (
                      <span
                        key={listId}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-[12.5px] font-medium text-foreground"
                      >
                        <span className={cn("size-2 rounded-full", list.color)} />
                        {list.name}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <p className="text-[12.5px] text-muted-foreground">
                  {t.noLists}
                </p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
