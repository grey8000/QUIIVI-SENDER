"use client";

import { CircleHelp, Menu, Search } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { d } = useI18n();

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-3 sm:px-5">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label={d.dash.nav.menu}
        className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      {/* Recherche décorative : la maquette n'indexe rien. */}
      <div className="relative min-w-0 flex-1 md:max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder={d.dash.topbar.searchPlaceholder}
          className="h-9 w-full rounded-lg border border-border bg-muted/50 pr-3 pl-9 text-[13px] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-card focus:outline-none"
        />
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        {/* Le sélecteur de langue reste visible sur mobile : c'est la seule
            façon de changer de langue une fois le tiroir fermé. */}
        <LanguageToggle />
        <ThemeToggle />
        <a
          href="/docs"
          aria-label={d.dash.topbar.help}
          className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground max-sm:hidden"
        >
          <CircleHelp className="size-4" />
        </a>
        <Button
          href="/playground"
          size="sm"
          className="ml-1 rounded-lg max-sm:hidden"
        >
          {d.dash.topbar.newMessage}
        </Button>
      </div>
    </header>
  );
}
