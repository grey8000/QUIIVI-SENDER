"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { getFlow } from "@/lib/mock";
import type { Message } from "@/lib/types";
import { formatRelative } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/status-badge";
import { Table, TableWrap, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { RouteChip, TypeChip } from "@/components/shared/message-chips";

export function MessageTable({ rows }: { rows: Message[] }) {
  const { d, locale } = useI18n();
  const router = useRouter();
  const c = d.dash.messages.columns;

  return (
    <TableWrap>
      <Table>
        <THead>
          <TH>{c.recipient}</TH>
          <TH>{c.status}</TH>
          <TH>{c.message}</TH>
          <TH>{c.type}</TH>
          <TH>{c.route}</TH>
          <TH>{c.flow}</TH>
          <TH align="right">{c.date}</TH>
        </THead>

        <TBody>
          {rows.map((message) => {
            const flow = getFlow(message.flowId);
            const href = `/messages/${message.id}`;

            return (
              <TR key={message.id} onClick={() => router.push(href)}>
                <TD className="font-mono text-[12.5px] whitespace-nowrap">
                  {/* Vrai lien pour le clavier ; le clic ligne est un raccourci souris. */}
                  <Link
                    href={href}
                    onClick={(event) => event.stopPropagation()}
                    className="hover:underline"
                  >
                    {message.direction === "inbound" ? message.from : message.to}
                  </Link>
                </TD>
                <TD>
                  <StatusBadge status={message.status} />
                </TD>
                <TD className="max-w-[20rem]">
                  <span className="block truncate text-muted-foreground">
                    {message.body}
                  </span>
                </TD>
                <TD>
                  <TypeChip type={message.type} />
                </TD>
                <TD>
                  <RouteChip route={message.route} />
                </TD>
                <TD>
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-[12.5px] text-muted-foreground">
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${flow?.color ?? "bg-zinc-400"}`}
                    />
                    {flow?.name}
                  </span>
                </TD>
                <TD align="right" className="whitespace-nowrap text-[12.5px] text-muted-foreground">
                  {formatRelative(message.createdAt, locale)}
                </TD>
              </TR>
            );
          })}
        </TBody>
      </Table>
    </TableWrap>
  );
}
