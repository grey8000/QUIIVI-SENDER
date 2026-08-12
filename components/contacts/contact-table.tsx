"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { fullName, getContactList, initialsOf } from "@/lib/mock";
import type { Contact } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";

function ListChips({ listIds }: { listIds: string[] }) {
  const { d } = useI18n();

  if (listIds.length === 0) {
    return (
      <span className="text-[12.5px] text-muted-foreground">
        {d.dash.contacts.noList}
      </span>
    );
  }

  return (
    <span className="flex flex-wrap items-center gap-1">
      {listIds.map((id) => {
        const list = getContactList(id);
        if (!list) return null;

        return (
          <span
            key={id}
            className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-muted-foreground"
          >
            <span className={cn("size-1.5 rounded-full", list.color)} />
            {list.name}
          </span>
        );
      })}
    </span>
  );
}

export function ContactTable({ rows }: { rows: Contact[] }) {
  const { d, locale } = useI18n();
  const c = d.dash.contacts;
  const router = useRouter();

  return (
    <TableWrap>
      <Table>
        <THead>
          <TH>{c.columns.contact}</TH>
          <TH>{c.columns.phone}</TH>
          <TH>{c.columns.lists}</TH>
          <TH align="right">{c.columns.messages}</TH>
          <TH>{c.columns.status}</TH>
          <TH align="right">{c.columns.added}</TH>
        </THead>

        <TBody>
          {rows.map((contact) => {
            const href = `/contacts/${contact.id}`;

            return (
              <TR key={contact.id} onClick={() => router.push(href)}>
                <TD>
                  <span className="flex items-center gap-2.5">
                    <Avatar initials={initialsOf(contact)} />
                    <span className="min-w-0">
                      {/* Vrai lien pour le clavier ; le clic ligne est un
                          raccourci souris. */}
                      <Link
                        href={href}
                        onClick={(event) => event.stopPropagation()}
                        className="block truncate font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {fullName(contact)}
                      </Link>
                      <span className="block truncate text-[12px] text-muted-foreground">
                        {contact.email ?? contact.city ?? "—"}
                      </span>
                    </span>
                  </span>
                </TD>

                <TD className="font-mono whitespace-nowrap">{contact.phone}</TD>

                <TD>
                  <ListChips listIds={contact.listIds} />
                </TD>

                <TD align="right" className="tabular-nums">
                  {contact.messagesSent}
                </TD>

                <TD>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
                      contact.subscribed
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                        : "bg-zinc-100 text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        contact.subscribed ? "bg-emerald-500" : "bg-zinc-400"
                      )}
                    />
                    {contact.subscribed ? c.subscribed : c.unsubscribed}
                  </span>
                </TD>

                <TD
                  align="right"
                  className="whitespace-nowrap text-muted-foreground"
                >
                  {formatDate(contact.createdAt, locale)}
                </TD>
              </TR>
            );
          })}
        </TBody>
      </Table>
    </TableWrap>
  );
}
