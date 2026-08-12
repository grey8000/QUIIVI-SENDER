"use client";

import { useI18n } from "@/lib/i18n";
import {
  curlSnippet,
  goSnippet,
  javaSnippet,
  nodeSnippet,
  phpSnippet,
  pythonSnippet,
  type SnippetOptions,
} from "@/lib/code-snippets";
import { countSegments } from "@/lib/sms";
import { unitPrice } from "@/lib/types";
import { Card, CardHeader } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { CodeTabs } from "@/components/ui/code-tabs";

/** Générateurs par langage, dans l'ordre des onglets. */
const LANGUAGES = [
  { id: "curl", label: "cURL", build: curlSnippet },
  { id: "node", label: "Node.js", build: nodeSnippet },
  { id: "python", label: "Python", build: pythonSnippet },
  { id: "php", label: "PHP", build: phpSnippet },
  { id: "go", label: "Go", build: goSnippet },
  { id: "java", label: "Java", build: javaSnippet },
];

export function IntegrationPanel({ options }: { options: SnippetOptions }) {
  const { d } = useI18n();
  const t = d.dash.playground.code;

  const body = options.body ?? "";
  const { segments } = countSegments(body);
  const billed = options.type === "mms" ? 1 : Math.max(segments, 1);

  // La réponse suit les valeurs du formulaire : c'est ce qui rend l'aperçu
  // crédible, un 202 figé ne dirait rien du message composé.
  const response = JSON.stringify(
    {
      id: "msg_2xK9f4Qe",
      status: "queued",
      to: options.to,
      from: options.senderId ?? "36180",
      type: options.type,
      route: options.route,
      segments: billed,
      cost: Number(
        (
          unitPrice(options.type ?? "sms", options.route ?? "standard") * billed
        ).toFixed(3)
      ),
      created_at: "2026-08-12T12:32:00.000Z",
    },
    null,
    2
  );

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <CardHeader title={t.title} subtitle={t.hint} />
        <div className="px-5 pb-5">
          <CodeTabs
            snippets={LANGUAGES.map((language) => ({
              id: language.id,
              label: language.label,
              code: language.build(options),
            }))}
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader title={t.response} subtitle={t.responseHint} />
        <div className="px-5 pb-5">
          <CodeBlock code={response} />
        </div>
      </Card>
    </div>
  );
}
