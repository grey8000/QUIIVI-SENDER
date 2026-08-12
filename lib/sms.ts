import type { Encoding } from "@/lib/types";

/**
 * Alphabet GSM-7 (03.38) + son extension. Tout caractère hors de ce jeu
 * bascule le message entier en UCS-2, ce qui divise la taille des segments.
 */
const GSM7 =
  "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?" +
  "¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà";

/** Ces caractères comptent double : ils sont codés sur deux septets. */
const GSM7_EXTENDED = "^{}\\[~]|€";

const LIMITS = {
  "GSM-7": { single: 160, multi: 153 },
  "UCS-2": { single: 70, multi: 67 },
} as const;

export interface SegmentInfo {
  encoding: Encoding;
  /** Longueur facturée (les caractères étendus comptent pour 2 en GSM-7). */
  length: number;
  segments: number;
  /** Caractères restants avant d'ouvrir un segment de plus. */
  remaining: number;
  maxPerSegment: number;
}

export function detectEncoding(text: string): Encoding {
  for (const char of text) {
    if (!GSM7.includes(char) && !GSM7_EXTENDED.includes(char)) {
      return "UCS-2";
    }
  }
  return "GSM-7";
}

export function countSegments(text: string): SegmentInfo {
  const encoding = detectEncoding(text);

  let length = 0;
  for (const char of text) {
    length += encoding === "GSM-7" && GSM7_EXTENDED.includes(char) ? 2 : 1;
  }

  const limits = LIMITS[encoding];
  const segments =
    length === 0
      ? 0
      : length <= limits.single
        ? 1
        : Math.ceil(length / limits.multi);
  const maxPerSegment = segments > 1 ? limits.multi : limits.single;
  const capacity = segments > 1 ? segments * limits.multi : limits.single;

  return {
    encoding,
    length,
    segments,
    remaining: capacity - length,
    maxPerSegment,
  };
}
