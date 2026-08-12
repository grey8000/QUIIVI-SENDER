"use client";

import { useI18n } from "@/lib/i18n";
import { PageHeader } from "@/components/ui/page-header";
import { SettingsNav } from "@/components/settings/settings-nav";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { d } = useI18n();

  return (
    <div className="mx-auto max-w-[64rem] space-y-6">
      <PageHeader
        title={d.dash.settings.title}
        subtitle={d.dash.settings.subtitle}
      />
      <SettingsNav />
      {children}
    </div>
  );
}
