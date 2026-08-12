"use client";

import { Plus, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { contactLists, listSize } from "@/lib/mock";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

/**
 * Grille des listes. Le clic sur une carte renvoie vers l'onglet Contacts
 * pré-filtré : la liste n'a pas d'écran dédié, elle *est* un filtre.
 */
export function ListsPanel({ onOpenList }: { onOpenList: (id: string) => void }) {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const t = d.dash.contacts.lists;

  return (
    <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
      {contactLists.map((list) => {
        const size = listSize(list.id);

        return (
          <button
            key={list.id}
            type="button"
            onClick={() => onOpenList(list.id)}
            className="group flex cursor-pointer flex-col rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-accent/40 hover:bg-accent-soft/30"
          >
            <span className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", list.color)} />
              <span className="truncate text-[14px] font-semibold tracking-tight text-foreground">
                {list.name}
              </span>
            </span>

            <span className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
              {list.description}
            </span>

            <span className="mt-4 flex items-end justify-between gap-3">
              <span>
                <span className="block text-[1.5rem] leading-none font-semibold tracking-[-0.03em] text-foreground">
                  {formatNumber(size, locale)}
                </span>
                {/* Le chiffre est déjà au-dessus : le libellé ne le répète pas. */}
                <span className="mt-1 block text-[12px] text-muted-foreground">
                  {d.dash.contacts.stats.total}
                </span>
              </span>
              <span className="text-[11.5px] text-muted-foreground">
                {t.created} {formatDate(list.createdAt, locale)}
              </span>
            </span>
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => toast({ title: t.toast, description: t.toastHint })}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border px-4 py-8 text-center transition-colors hover:border-accent/40 hover:bg-accent-soft/30"
      >
        <span className="grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground">
          <Plus className="size-4" />
        </span>
        <span className="text-[13px] font-medium text-foreground">
          {t.newList}
        </span>
        <span className="max-w-[14rem] text-[12px] text-muted-foreground">
          {t.newListHint}
        </span>
      </button>

      {contactLists.length === 0 && (
        <p className="col-span-full flex items-center gap-2 text-[13px] text-muted-foreground">
          <Users className="size-4" />
          {t.newListHint}
        </p>
      )}
    </div>
  );
}
