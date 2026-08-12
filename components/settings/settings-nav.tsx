"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Sous-navigation des paramètres. Même allure que les `Tabs` du reste du
 * dashboard, mais en liens : chaque onglet est une page à part entière.
 */
export function SettingsNav() {
  const { d } = useI18n();
  const pathname = usePathname();
  const t = d.dash.settings.nav;

  const items = [
    { href: "/settings", label: t.profile },
    { href: "/settings/team", label: t.team },
    { href: "/settings/notifications", label: t.notifications },
    { href: "/settings/billing", label: t.billing },
  ];

  return (
    <div className="max-w-full overflow-x-auto">
      <nav className="inline-flex items-center gap-1 rounded-lg bg-muted p-1">
        {items.map((item) => {
          // « /settings » est le profil : sans égalité stricte, il resterait
          // actif sur toutes les sous-pages.
          const active =
            item.href === "/settings"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
                active
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
