"use client";

import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn, formatTime } from "@/lib/utils";

/**
 * Rendu du message tel qu'il apparaît sur le mobile du destinataire.
 * `incoming` = bulle reçue (grise, à gauche) ; sinon bulle envoyée (violette,
 * à droite) — c'est le cas des réponses entrantes vues côté abonné.
 *
 * L'écran garde des couleurs littérales (blanc, zinc) même en thème sombre :
 * c'est un objet représenté, pas une surface de l'interface.
 */
export function PhonePreview({
  sender,
  body,
  imageUrl,
  at,
  incoming = true,
  className,
}: {
  sender: string;
  body: string;
  imageUrl?: string;
  at: string;
  incoming?: boolean;
  className?: string;
}) {
  const { locale } = useI18n();
  const time = formatTime(at, locale);

  return (
    <div className={cn("mx-auto w-full max-w-[16.5rem]", className)}>
      <div className="rounded-[2.2rem] bg-ink p-[3px] shadow-xl">
        <div className="overflow-hidden rounded-[2rem] bg-white">
          {/* Barre d'état */}
          <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1">
            <span className="text-[10px] font-semibold text-zinc-900">
              {time}
            </span>
            <span className="absolute top-1.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />
            <span className="flex items-center gap-[3px]">
              {[3, 5, 7, 9].map((height) => (
                <span
                  key={height}
                  className="w-[2px] rounded-full bg-zinc-900"
                  style={{ height }}
                />
              ))}
            </span>
          </div>

          {/* En-tête de conversation */}
          <div className="flex items-center gap-1.5 border-b border-zinc-200 px-3 pt-1 pb-2">
            <ChevronLeft className="size-3.5 shrink-0 text-zinc-400" />
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-[9px] font-semibold text-zinc-600">
              {sender.slice(0, 2).toUpperCase()}
            </span>
            <span className="truncate text-[11px] font-medium text-zinc-900">
              {sender}
            </span>
          </div>

          {/* Fil */}
          <div className="flex min-h-[13rem] flex-col gap-1.5 px-3 py-4">
            <div
              className={cn(
                "flex flex-col",
                incoming ? "items-start" : "items-end"
              )}
            >
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt=""
                  width={480}
                  height={320}
                  className={cn(
                    "mb-1 w-[85%] rounded-2xl object-cover",
                    incoming ? "rounded-bl-md" : "rounded-br-md"
                  )}
                />
              )}
              <p
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-[11.5px] leading-snug",
                  incoming
                    ? "rounded-bl-md bg-zinc-100 text-zinc-900"
                    : "rounded-br-md bg-accent text-white"
                )}
              >
                {body}
              </p>
              <span className="mt-1 px-1 text-[9.5px] text-zinc-400">
                {time}
              </span>
            </div>
          </div>

          {/* Barre de saisie décorative */}
          <div className="flex items-center gap-2 border-t border-zinc-200 px-3 py-2">
            <span className="h-6 flex-1 rounded-full bg-zinc-100" />
            <span className="size-6 rounded-full bg-zinc-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
