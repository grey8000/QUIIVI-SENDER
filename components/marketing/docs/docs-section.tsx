import type { DocSection } from "@/components/marketing/docs/docs-nav";

export function DocsSection({
  id,
  title,
  children,
}: {
  id: DocSection;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="display-3 text-foreground">
        {title}
      </h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

export function DocsProse({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
      {children}
    </p>
  );
}

export function DocsLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
      {children}
    </p>
  );
}
