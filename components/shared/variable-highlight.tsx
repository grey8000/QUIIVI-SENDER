import { VARIABLE_PATTERN } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Exemples utilisés par l'aperçu pour rendre un message lisible. */
const SAMPLES: Record<string, string> = {
  firstName: "Léa",
  lastName: "Fontaine",
  code: "4291",
  orderId: "48210",
  cartId: "7c41",
  date: "jeudi",
  time: "14 h 30",
  address: "12 rue des Lilas",
  amount: "10",
  discount: "20",
  brand: "Maison Rivière",
  event: "l'atelier du 24",
};

export function fillVariables(body: string): string {
  return body.replace(
    VARIABLE_PATTERN,
    (match, name: string) => SAMPLES[name] ?? match
  );
}

/**
 * Affiche un corps de message en mettant ses `{{variables}}` en évidence.
 * `String.split` avec un motif capturant renvoie alternativement du texte et
 * un nom de variable, ce qui évite de manipuler les index à la main.
 */
export function VariableHighlight({
  body,
  className,
}: {
  body: string;
  className?: string;
}) {
  const parts = body.split(new RegExp(VARIABLE_PATTERN.source, "g"));

  return (
    <span className={className}>
      {parts.map((part, index) =>
        // Les index impairs sont les groupes capturés, donc les variables.
        index % 2 === 1 ? (
          <span
            key={index}
            className={cn(
              "rounded px-1 py-px font-mono text-[0.92em]",
              "bg-accent-soft text-accent-deep"
            )}
          >
            {part}
          </span>
        ) : (
          part
        )
      )}
    </span>
  );
}
