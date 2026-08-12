import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { MarketingFooter } from "@/components/layout/marketing-footer";

// `data-vitrine` force la palette claire de la vitrine, même si le dashboard
// est réglé sur le thème sombre (voir app/globals.css).
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-vitrine
      className="flex min-h-screen flex-col bg-surface text-foreground"
    >
      <MarketingNavbar />
      <main className="flex-1 px-3 sm:px-4">{children}</main>
      <MarketingFooter />
    </div>
  );
}
