"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Logo } from "@/components/layout/logo";
import { LanguageToggle } from "@/components/layout/language-toggle";

export function MarketingFooter() {
  const { d } = useI18n();

  const columns = [
    {
      title: d.footer.product,
      links: [
        { label: d.footer.links.features, href: "/#features" },
        { label: d.nav.pricing, href: "/pricing" },
        { label: d.footer.links.playground, href: "/login" },
        { label: d.footer.links.status, href: "#" },
      ],
    },
    {
      title: d.footer.developers,
      links: [
        { label: d.footer.links.documentation, href: "/docs" },
        { label: d.footer.links.apiReference, href: "/docs" },
        { label: d.footer.links.sdks, href: "/docs" },
        { label: d.footer.links.webhooks, href: "/docs" },
      ],
    },
    {
      title: d.footer.company,
      links: [
        { label: d.footer.links.about, href: "#" },
        { label: d.footer.links.blog, href: "#" },
        { label: d.nav.contact, href: "/contact" },
        { label: d.footer.links.careers, href: "#" },
      ],
    },
    {
      title: d.footer.legal,
      links: [
        { label: d.footer.links.privacy, href: "#" },
        { label: d.footer.links.terms, href: "#" },
        { label: d.footer.links.dpa, href: "#" },
        { label: d.footer.links.cookies, href: "#" },
      ],
    },
  ];

  return (
    <footer className="px-3 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-3xl bg-ink text-white">
        <div className="mx-auto max-w-[74rem] px-6 pt-14 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <Logo tone="dark" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
                {d.footer.tagline}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs text-zinc-300">
                  {d.footer.systemsOperational}
                </span>
              </span>
              <div className="mt-6">
                <LanguageToggle tone="dark" className="w-fit" />
              </div>
            </div>
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[13px] font-semibold text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center">
            <p className="text-xs text-zinc-500">{d.footer.copyright}</p>
            <p className="text-xs text-zinc-500">{d.footer.madeIn}</p>
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none flex select-none justify-center overflow-hidden"
        >
          <span className="translate-y-[0.22em] text-[6rem] leading-none font-semibold tracking-[-0.04em] text-white/[0.06] sm:text-[11rem] lg:text-[15rem]">
            QUIIVI
          </span>
        </div>
      </div>
    </footer>
  );
}
