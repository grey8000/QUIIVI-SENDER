"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

/**
 * Coquille du back office : hauteur fixée au viewport, la sidebar ne défile
 * jamais, seul le contenu scrolle. Sous `lg`, la sidebar passe en tiroir.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { d } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-screen gap-0 bg-surface p-3 lg:gap-2">
      <aside className="hidden lg:block">
        <Sidebar />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={d.common.close}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 cursor-default bg-ink/40 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 flex bg-surface shadow-2xl">
            <Sidebar onNavigate={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={d.common.close}
              className="absolute top-4 -right-11 grid size-9 cursor-pointer place-items-center rounded-lg bg-card text-muted-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card">
        <Topbar onOpenMenu={() => setMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
