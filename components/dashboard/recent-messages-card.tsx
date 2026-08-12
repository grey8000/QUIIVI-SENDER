"use client";

import Link from "next/link";
import { Image as ImageIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { recentMessages } from "@/lib/mock";
import { formatRelative } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

export function RecentMessagesCard() {
  const { d, locale } = useI18n();
  const r = d.dash.overview.recent;

  return (
    <Card>
      <CardHeader title={r.title} action={r.viewAll} actionHref="/messages" />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[38rem]">
          <thead>
            <tr className="border-y border-border bg-muted/40">
              <th className="px-5 py-2 text-left text-[11px] font-medium text-muted-foreground">
                {r.columns.recipient}
              </th>
              <th className="px-3 py-2 text-left text-[11px] font-medium text-muted-foreground">
                {r.columns.status}
              </th>
              <th className="px-3 py-2 text-left text-[11px] font-medium text-muted-foreground">
                {r.columns.preview}
              </th>
              <th className="px-3 py-2 text-left text-[11px] font-medium text-muted-foreground">
                {r.columns.route}
              </th>
              <th className="px-5 py-2 text-right text-[11px] font-medium text-muted-foreground">
                {r.columns.date}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recentMessages.map((message) => (
              <tr
                key={message.id}
                className="transition-colors hover:bg-muted/40"
              >
                <td className="px-5 py-3 font-mono text-[12.5px] whitespace-nowrap text-foreground">
                  <Link href={`/messages/${message.id}`} className="hover:underline">
                    {message.direction === "inbound" ? message.from : message.to}
                  </Link>
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={message.status} />
                </td>
                <td className="max-w-[16rem] px-3 py-3">
                  <span className="flex items-center gap-1.5">
                    {message.type === "mms" && (
                      <ImageIcon className="size-3.5 shrink-0 text-muted-foreground" />
                    )}
                    <span className="truncate text-[13px] text-muted-foreground">
                      {message.body}
                    </span>
                  </span>
                </td>
                <td className="px-3 py-3 text-[12.5px] whitespace-nowrap text-muted-foreground">
                  {d.dash.route[message.route]}
                </td>
                <td className="px-5 py-3 text-right text-[12.5px] whitespace-nowrap text-muted-foreground">
                  {formatRelative(message.createdAt, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
