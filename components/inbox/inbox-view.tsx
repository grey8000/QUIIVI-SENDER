"use client";

import { useMemo, useState } from "react";
import { MessagesSquare, MessageSquareOff } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { conversations, lastMessage, MOCK_NOW_MS } from "@/lib/mock";
import type { Conversation, ConversationMessage } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { useToast } from "@/components/ui/toast";
import { ConversationList } from "@/components/inbox/conversation-list";
import { ConversationThread } from "@/components/inbox/conversation-thread";

export function InboxView() {
  const { d } = useI18n();
  const { toast } = useToast();
  const t = d.dash.inbox;

  // Aucun fil préselectionné : les compteurs de non-lus restent justes à
  // l'arrivée, et sur mobile la page s'ouvre bien sur la liste.
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  /** Fils ouverts pendant la session : leur pastille de non-lu retombe. */
  const [readIds, setReadIds] = useState<string[]>([]);
  /** Réponses écrites dans le composer, empilées par conversation. */
  const [replies, setReplies] = useState<Record<string, ConversationMessage[]>>(
    {}
  );
  const [draft, setDraft] = useState("");

  const threads = useMemo(
    () =>
      conversations.map((conversation) => ({
        ...conversation,
        messages: [...conversation.messages, ...(replies[conversation.id] ?? [])],
      })),
    [replies]
  );

  /** Un fil ouvert pendant la session ne compte plus comme non lu. */
  const unread = useMemo(() => {
    const read = new Set(readIds);
    return (conversation: Conversation) =>
      conversation.unread > 0 && !read.has(conversation.id);
  }, [readIds]);

  const unreadCount = threads.filter(unread).length;

  const visible = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const digits = needle.replace(/\D/g, "");

    return threads.filter((conversation) => {
      if (filter === "unread" && !unread(conversation)) return false;
      if (!needle) return true;

      return (
        (conversation.name ?? "").toLowerCase().includes(needle) ||
        (digits.length > 0 &&
          conversation.phone.replace(/\D/g, "").includes(digits)) ||
        conversation.messages.some((message) =>
          message.body.toLowerCase().includes(needle)
        )
      );
    });
  }, [threads, search, filter, unread]);

  const selected = threads.find((conversation) => conversation.id === selectedId);

  function open(id: string) {
    setSelectedId(id);
    setDraft("");
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function send() {
    if (!selected || draft.trim() === "") return;

    const reply: ConversationMessage = {
      id: `${selected.id}_reply_${(replies[selected.id]?.length ?? 0) + 1}`,
      direction: "outbound",
      body: draft.trim(),
      // Les réponses de la session sont datées de l'instant figé : la maquette
      // n'a pas d'horloge réelle.
      at: new Date(MOCK_NOW_MS).toISOString(),
      status: "sent",
    };

    setReplies((prev) => ({
      ...prev,
      [selected.id]: [...(prev[selected.id] ?? []), reply],
    }));
    setDraft("");
    toast({ title: t.sentToast, description: t.sentToastHint });
  }

  return (
    <div className="mx-auto flex h-full max-w-[80rem] flex-col gap-5">
      <PageHeader title={t.title} subtitle={t.subtitle} />

      <Notice icon={MessageSquareOff} tone="neutral" title={t.ruleTitle}>
        {t.ruleBody}
      </Notice>

      {/* Sur mobile la carte se contente de la place restante : le composer
          reste visible sans scroller. Au-delà de `lg`, on garantit une hauteur
          minimale pour que le fil ne devienne pas un hublot. */}
      <Card className="flex min-h-0 flex-1 overflow-hidden lg:min-h-[34rem]">
        <ConversationList
          conversations={visible}
          selectedId={selectedId}
          onSelect={open}
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
          unreadCount={unreadCount}
          isUnread={unread}
          lastOf={lastMessage}
          className={
            // Sous `lg`, un seul volet à la fois : la liste s'efface dès qu'un
            // fil est ouvert.
            selected
              ? "hidden w-full shrink-0 border-r border-border lg:flex lg:w-[21rem]"
              : "flex w-full shrink-0 border-r border-border lg:w-[21rem]"
          }
        />

        {selected ? (
          <ConversationThread
            conversation={selected}
            draft={draft}
            onDraftChange={setDraft}
            onSend={send}
            onBack={() => setSelectedId(null)}
            className="flex-1"
          />
        ) : (
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <EmptyState
              icon={MessagesSquare}
              title={t.pickTitle}
              body={t.pickBody}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
