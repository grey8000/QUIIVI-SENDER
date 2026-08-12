"use client";

import { Image as ImageIcon, MessagesSquare } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Conversation } from "@/lib/types";
import { cn, formatRelative } from "@/lib/utils";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/search-input";
import { Tabs } from "@/components/ui/tabs";

function initials(conversation: Conversation): string {
  if (!conversation.name) return "?";
  return conversation.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ConversationList({
  conversations,
  selectedId,
  onSelect,
  search,
  onSearchChange,
  filter,
  onFilterChange,
  unreadCount,
  isUnread,
  lastOf,
  className,
}: {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  filter: string;
  onFilterChange: (value: string) => void;
  unreadCount: number;
  isUnread: (conversation: Conversation) => boolean;
  lastOf: (conversation: Conversation) => {
    body: string;
    at: string;
    direction: string;
  };
  className?: string;
}) {
  const { d, locale } = useI18n();
  const t = d.dash.inbox;

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex flex-col gap-2.5 border-b border-border p-3">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder={t.search}
        />
        <Tabs
          value={filter}
          onChange={onFilterChange}
          items={[
            { value: "all", label: t.filterAll },
            { value: "unread", label: t.filterUnread, count: unreadCount },
          ]}
        />
      </div>

      {conversations.length === 0 ? (
        <EmptyState
          icon={MessagesSquare}
          title={t.emptyTitle}
          body={t.emptyBody}
          className="py-12"
        />
      ) : (
        <ul className="min-h-0 flex-1 overflow-y-auto">
          {conversations.map((conversation) => {
            const last = lastOf(conversation);
            const unread = isUnread(conversation);
            const active = conversation.id === selectedId;

            return (
              <li key={conversation.id}>
                <button
                  type="button"
                  onClick={() => onSelect(conversation.id)}
                  className={cn(
                    "flex w-full cursor-pointer gap-3 border-b border-border px-3.5 py-3 text-left transition-colors",
                    active ? "bg-accent-soft" : "hover:bg-muted/50"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
                      active
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {initials(conversation)}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span
                        className={cn(
                          "truncate text-[13px]",
                          unread
                            ? "font-semibold text-foreground"
                            : "font-medium text-foreground"
                        )}
                      >
                        {conversation.name ?? conversation.phone}
                      </span>
                      <span className="shrink-0 text-[11px] whitespace-nowrap text-muted-foreground">
                        {formatRelative(last.at, locale)}
                      </span>
                    </span>

                    <span className="mt-0.5 flex items-center gap-1.5">
                      {conversation.type === "mms" && (
                        <ImageIcon className="size-3 shrink-0 text-muted-foreground" />
                      )}
                      <span
                        className={cn(
                          "truncate text-[12.5px]",
                          unread
                            ? "font-medium text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {last.direction === "outbound" && "↩ "}
                        {last.body}
                      </span>
                      {unread && (
                        <span className="ml-auto size-2 shrink-0 rounded-full bg-accent" />
                      )}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
