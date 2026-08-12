import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { AuthBackLink } from "@/components/auth/auth-back-link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-vitrine
      className="relative flex min-h-screen flex-col bg-surface text-foreground"
    >
      {/* Le halo est plus large que l'écran : sans ce cadre qui le rogne, il
          ajoute une barre de défilement horizontale sur mobile. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="glow-accent absolute -top-40 left-1/2 h-[28rem] w-[54rem] -translate-x-1/2 [--glow:0.18]" />
      </div>

      <header className="relative flex items-center justify-between px-5 py-5 sm:px-7">
        <Logo />
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <AuthBackLink>
            <ArrowLeft className="size-3.5" />
          </AuthBackLink>
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-5 py-10">
        {children}
      </main>

      <footer className="relative px-6 py-6 text-center">
        <Link
          href="/docs"
          className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          api.quiivi.com/v1
        </Link>
      </footer>
    </div>
  );
}
