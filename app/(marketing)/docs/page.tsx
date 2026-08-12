"use client";

import { useI18n } from "@/lib/i18n";
import { CodeBlock } from "@/components/ui/code-block";
import { CodeTabs } from "@/components/ui/code-tabs";
import { CopyButton } from "@/components/ui/copy-button";
import { PageHero } from "@/components/marketing/page-hero";
import { Panel } from "@/components/marketing/panel";
import { DocsNav } from "@/components/marketing/docs/docs-nav";
import {
  DocsLabel,
  DocsProse,
  DocsSection,
} from "@/components/marketing/docs/docs-section";
import { Endpoint } from "@/components/marketing/docs/endpoint";
import { ParamTable } from "@/components/marketing/docs/param-table";
import { Callout } from "@/components/marketing/docs/callout";
import {
  curlSnippet,
  goSnippet,
  javaSnippet,
  nodeSnippet,
  phpSnippet,
  pythonSnippet,
} from "@/lib/code-snippets";
import {
  API_BASE_URL,
  authSnippet,
  errorResponse,
  inboundRequest,
  inboundResponse,
  mmsResponse,
  signatureSnippet,
  smsResponse,
  webhookPayload,
} from "@/lib/docs-snippets";

const MMS_OPTIONS = {
  type: "mms" as const,
  imageUrl: "https://cdn.example.com/promo.jpg",
  body: "Your ticket for Saturday is attached.",
};

export default function DocsPage() {
  const { d } = useI18n();
  const doc = d.docs;

  const smsSnippets = [
    { id: "curl", label: "cURL", code: curlSnippet() },
    { id: "node", label: "Node.js", code: nodeSnippet() },
    { id: "python", label: "Python", code: pythonSnippet() },
    { id: "php", label: "PHP", code: phpSnippet() },
    { id: "go", label: "Go", code: goSnippet() },
    { id: "java", label: "Java", code: javaSnippet() },
  ];

  const mmsSnippets = [
    { id: "curl", label: "cURL", code: curlSnippet(MMS_OPTIONS) },
    { id: "node", label: "Node.js", code: nodeSnippet(MMS_OPTIONS) },
    { id: "python", label: "Python", code: pythonSnippet(MMS_OPTIONS) },
  ];

  return (
    <>
      <PageHero
        kicker={doc.kicker}
        title={doc.title1}
        titleAccent={doc.titleAccent}
        subtitle={doc.subtitle}
      />

      {/* `overflow-visible` : sans ça, l'overflow-hidden du Panel casse le
          `position: sticky` de la nav d'ancres. */}
      <Panel
        className="mt-3 overflow-visible py-14 sm:mt-4 sm:py-16"
        innerClassName="lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14"
      >
        <DocsNav />

        <div className="min-w-0 space-y-16">
          <DocsSection id="intro" title={doc.intro.title}>
            <DocsProse>{doc.intro.body1}</DocsProse>
            <DocsProse>{doc.intro.body2}</DocsProse>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card py-2 pr-2 pl-4">
              <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                {doc.baseUrlLabel}
              </span>
              <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-foreground">
                {API_BASE_URL}
              </code>
              <CopyButton value={API_BASE_URL} tone="light" />
            </div>
          </DocsSection>

          <DocsSection id="auth" title={doc.auth.title}>
            <DocsProse>{doc.auth.body}</DocsProse>
            <CodeBlock code={authSnippet} filename="authorization.sh" />
            <Callout tone="warning" title={doc.auth.warningTitle}>
              {doc.auth.warningBody}
            </Callout>
          </DocsSection>

          <DocsSection id="sendSms" title={doc.sendSms.title}>
            <DocsProse>{doc.sendSms.body}</DocsProse>
            <Endpoint method="POST" path={`${API_BASE_URL}/messages`} />
            <DocsLabel>{doc.paramsTitle}</DocsLabel>
            <ParamTable params={doc.sendSms.params} />
            <DocsLabel>{doc.requestTitle}</DocsLabel>
            <CodeTabs snippets={smsSnippets} />
            <DocsLabel>{doc.responseTitle}</DocsLabel>
            <CodeBlock code={smsResponse} filename="200 OK" />
          </DocsSection>

          <DocsSection id="sendMms" title={doc.sendMms.title}>
            <DocsProse>{doc.sendMms.body}</DocsProse>
            <Callout tone="tip" title={doc.sendMms.calloutTitle}>
              {doc.sendMms.calloutBody}
            </Callout>
            <DocsLabel>{doc.requestTitle}</DocsLabel>
            <CodeTabs snippets={mmsSnippets} />
            <DocsLabel>{doc.responseTitle}</DocsLabel>
            <CodeBlock code={mmsResponse} filename="200 OK" />
          </DocsSection>

          <DocsSection id="routes" title={doc.routes.title}>
            <DocsProse>{doc.routes.body}</DocsProse>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  route: &quot;standard&quot;
                </p>
                <h3 className="mt-3 text-[15px] font-medium text-foreground">
                  {doc.routes.standardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {doc.routes.standardBody}
                </p>
              </div>
              <div className="rounded-xl border border-accent/40 bg-accent-soft p-5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent-deep uppercase">
                  route: &quot;premium&quot;
                </p>
                <h3 className="mt-3 text-[15px] font-medium text-foreground">
                  {doc.routes.premiumTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {doc.routes.premiumBody}
                </p>
              </div>
            </div>
            <Callout tone="tip" title={doc.routes.calloutTitle}>
              {doc.routes.calloutBody}
            </Callout>
          </DocsSection>

          <DocsSection id="inbound" title={doc.inbound.title}>
            <DocsProse>{doc.inbound.body}</DocsProse>
            <Callout tone="warning" title={doc.inbound.calloutTitle}>
              {doc.inbound.calloutBody}
            </Callout>
            <Endpoint method="GET" path={`${API_BASE_URL}/conversations`} />
            <DocsLabel>{doc.requestTitle}</DocsLabel>
            <CodeBlock code={inboundRequest} filename="conversations.sh" />
            <DocsLabel>{doc.responseTitle}</DocsLabel>
            <CodeBlock code={inboundResponse} filename="200 OK" />
          </DocsSection>

          <DocsSection id="webhooks" title={doc.webhooks.title}>
            <DocsProse>{doc.webhooks.body}</DocsProse>
            <DocsLabel>{doc.webhooks.eventsTitle}</DocsLabel>
            <div className="overflow-hidden rounded-xl border border-border">
              <ul className="divide-y divide-border bg-card">
                {doc.webhooks.events.map((event) => (
                  <li
                    key={event.name}
                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <code className="font-mono text-[13px] font-medium text-accent-deep sm:w-56 sm:shrink-0">
                      {event.name}
                    </code>
                    <span className="text-sm text-muted-foreground">
                      {event.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <DocsLabel>{doc.webhooks.payloadTitle}</DocsLabel>
            <CodeBlock code={webhookPayload} filename="message.delivered" />
            <DocsLabel>{doc.webhooks.signatureTitle}</DocsLabel>
            <DocsProse>{doc.webhooks.signatureBody}</DocsProse>
            <CodeBlock code={signatureSnippet} filename="verify-signature.ts" />
          </DocsSection>

          <DocsSection id="errors" title={doc.errors.title}>
            <DocsProse>{doc.errors.body}</DocsProse>
            <CodeBlock code={errorResponse} filename="422 Unprocessable" />
            <div className="overflow-hidden rounded-xl border border-border">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem]">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      <th className="px-4 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                        {doc.errors.columns.code}
                      </th>
                      <th className="px-4 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                        {doc.errors.columns.name}
                      </th>
                      <th className="px-4 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
                        {doc.errors.columns.description}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {doc.errors.rows.map((row) => (
                      <tr key={row.name}>
                        <td className="px-4 py-3 align-top font-mono text-[13px] text-foreground">
                          {row.code}
                        </td>
                        <td className="px-4 py-3 align-top">
                          <code className="font-mono text-[13px] font-medium text-accent-deep">
                            {row.name}
                          </code>
                        </td>
                        <td className="px-4 py-3 align-top text-sm leading-relaxed text-muted-foreground">
                          {row.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </DocsSection>
        </div>
      </Panel>
    </>
  );
}
