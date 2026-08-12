import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Fil d'Ariane d'un assistant. `current` est l'index (base 0) de l'étape en
 * cours ; les précédentes passent en « validé ».
 */
export function Stepper({
  steps,
  current,
  className,
}: {
  steps: string[];
  current: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex items-center gap-2", className)}>
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;

        return (
          // Sur mobile chaque étape occupe la largeur de son contenu ; à
          // partir de `sm` elles se partagent la ligne et les traits de
          // liaison absorbent l'espace restant.
          <li key={step} className="flex min-w-0 items-center gap-2 sm:flex-1">
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold transition-colors",
                done && "bg-accent text-accent-foreground",
                active && "bg-accent-soft text-accent-deep ring-2 ring-accent/30",
                !done && !active && "bg-muted text-muted-foreground"
              )}
            >
              {done ? <Check className="size-3.5" /> : index + 1}
            </span>
            {/* Sur mobile, cinq libellés tronqués deviennent illisibles :
                seul celui de l'étape en cours reste affiché. */}
            <span
              className={cn(
                "truncate text-[12.5px]",
                active
                  ? "font-medium text-foreground"
                  : "hidden text-muted-foreground sm:inline"
              )}
            >
              {step}
            </span>
            {index < steps.length - 1 && (
              // Le trait de liaison disparaît sur mobile : la place restante
              // sert au libellé de l'étape en cours.
              <span className="hidden h-px min-w-3 flex-1 bg-border sm:block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
