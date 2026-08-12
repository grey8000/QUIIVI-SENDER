"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { navGroups } from "@/lib/navigation";
import { unreadConversations } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/logo";
import { CreditsWidget } from "@/components/layout/credits-widget";
import { UserMenu } from "@/components/layout/user-menu";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { d } = useI18n();
  const pathname = usePathname();

  function isActive(href: string) {
    return href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <div className="flex h-full w-60 shrink-0 flex-col gap-4 px-3 py-4">
      <div className="px-2">
        <Logo />
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto">
        {navGroups.map((group, index) => (
          <div key={index}>
            {group.title && (
              <p className="mb-1.5 px-2.5 text-[11px] font-medium text-muted-foreground">
                {group.title(d)}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map(({ href, icon: Icon, label, badge }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                        active
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4 shrink-0",
                          active ? "text-accent" : "text-muted-foreground"
                        )}
                      />
                      <span className="flex-1 truncate">{label(d)}</span>
                      {badge === "unread" && unreadConversations > 0 && (
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
                          {unreadConversations}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-1">
        <CreditsWidget />
        <Link
          href="/settings"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
            isActive("/settings")
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
          )}
        >
          <Settings
            className={cn(
              "size-4 shrink-0",
              isActive("/settings") ? "text-accent" : "text-muted-foreground"
            )}
          />
          {d.dash.nav.settings}
        </Link>
        <UserMenu />
      </div>
    </div>
  );
}
