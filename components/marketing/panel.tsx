import { cn } from "@/lib/utils";

type PanelTone = "light" | "dark" | "accent";

const toneClasses: Record<PanelTone, string> = {
  light: "bg-card text-foreground",
  dark: "bg-ink text-white",
  accent: "bg-accent text-white",
};

/**
 * Bloc de contenu de la vitrine : un grand panneau arrondi posé sur le cadre
 * lavande de la page. Toutes les sections passent par là — c'est ce qui donne
 * le rythme du site.
 */
export function Panel({
  id,
  tone = "light",
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: PanelTone;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden rounded-3xl",
        id && "scroll-mt-24",
        toneClasses[tone],
        className
      )}
    >
      <div className={cn("mx-auto max-w-[74rem] px-6 sm:px-10", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
