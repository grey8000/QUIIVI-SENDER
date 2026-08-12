"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { LanguageToggle } from "@/components/layout/language-toggle";

export function MarketingNavbar() {
  const { d } = useI18n();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/#use-cases", label: d.nav.useCases },
    { href: "/#features", label: d.nav.product },
    { href: "/pricing", label: d.nav.pricing },
    { href: "/docs", label: d.nav.docs },
    { href: "/contact", label: d.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 px-3 py-3 sm:px-4 sm:py-4">
      <div className="mx-auto max-w-[74rem]">
        <div className="rounded-2xl border border-border/70 bg-card/85 shadow-sm backdrop-blur-xl">
          <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-5">
            <Logo />

            <nav className="hidden items-center gap-0.5 md:flex">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2.5 md:flex">
              <LanguageToggle />
              <Button
                variant="ghost"
                size="sm"
                href="/login"
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                {d.common.login}
              </Button>
              <Button
                variant="primary"
                size="sm"
                href="/signup"
                className="rounded-full px-4"
              >
                {d.common.getStarted}
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted md:hidden"
              onClick={() => setOpen(!open)}
              aria-label={d.common.menu}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {open && (
            <div className="border-t border-border px-4 py-4 md:hidden">
              <nav className="flex flex-col gap-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <LanguageToggle />
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    href="/login"
                    className="rounded-full text-muted-foreground"
                  >
                    {d.common.login}
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    href="/signup"
                    className="rounded-full px-4"
                  >
                    {d.common.getStarted}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
