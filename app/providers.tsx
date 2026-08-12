"use client";

import { ThemeProvider } from "next-themes";
import { CreditsProvider } from "@/lib/credits";
import { LanguageProvider } from "@/lib/i18n";
import { ToastProvider } from "@/components/ui/toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <LanguageProvider>
        <CreditsProvider>
          <ToastProvider>{children}</ToastProvider>
        </CreditsProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
