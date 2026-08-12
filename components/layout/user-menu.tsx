"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronsUpDown, ExternalLink, LogOut, Settings, User } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { account } from "@/lib/mock";

export function UserMenu() {
  const { d } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const items = [
    { icon: User, label: d.dash.user.account, href: "/settings" },
    { icon: Settings, label: d.dash.user.settings, href: "/settings" },
    { icon: ExternalLink, label: d.dash.user.backToSite, href: "/" },
    { icon: LogOut, label: d.dash.user.logout, href: "/login" },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-card"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-[12px] font-semibold text-accent-foreground">
          {account.initials}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-medium text-foreground">
            {account.name}
          </span>
          <span className="block truncate text-[11px] text-muted-foreground">
            {account.company}
          </span>
        </span>
        <ChevronsUpDown className="size-3.5 shrink-0 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute bottom-full left-0 z-50 mb-2 w-full min-w-52 overflow-hidden rounded-xl border border-border bg-card p-1 shadow-lg">
          <p className="truncate px-2.5 py-2 text-[11px] text-muted-foreground">
            {account.email}
          </p>
          <div className="my-1 h-px bg-border" />
          {items.map(({ icon: Icon, label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-foreground transition-colors hover:bg-muted"
            >
              <Icon className="size-3.5 text-muted-foreground" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
