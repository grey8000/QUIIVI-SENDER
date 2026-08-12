"use client";

import { useState } from "react";
import { Plus, ShieldAlert, TriangleAlert } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { apiKeys, flowsForKey } from "@/lib/mock";
import type { ApiKey, ApiKeyPermission } from "@/lib/types";
import { cn, formatDate, formatRelative } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { Modal } from "@/components/ui/modal";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { ApiKeyCreateModal } from "@/components/developers/api-key-create-modal";

/** Classes littérales : l'étendue d'une permission se lit à sa couleur. */
const permissionClasses: Record<ApiKeyPermission, string> = {
  full: "bg-accent-soft text-accent-deep",
  sending: "bg-muted text-muted-foreground",
  readonly: "border border-border text-muted-foreground",
};

export function ApiKeysView() {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const k = d.dash.apiKeys;

  const [creating, setCreating] = useState(false);
  const [revoking, setRevoking] = useState<ApiKey | null>(null);

  function confirmRevoke() {
    toast({
      title: k.revokeModal.toast,
      description: k.revokeModal.toastHint,
      variant: "success",
    });
    setRevoking(null);
  }

  return (
    <div className="mx-auto max-w-[80rem] space-y-6">
      <PageHeader title={k.title} subtitle={k.subtitle}>
        <Button onClick={() => setCreating(true)}>
          <Plus className="size-4" />
          {k.new}
        </Button>
      </PageHeader>

      <Notice icon={ShieldAlert} tone="neutral" title={k.security.title}>
        {k.security.body}
      </Notice>

      <Card className="overflow-hidden">
        <TableWrap>
          <Table minWidth="min-w-[58rem]">
            <THead>
              <TH>{k.columns.name}</TH>
              <TH>{k.columns.token}</TH>
              <TH>{k.columns.permission}</TH>
              <TH>{k.columns.flows}</TH>
              <TH>{k.columns.lastUsed}</TH>
              <TH align="right"> </TH>
            </THead>
            <TBody>
              {apiKeys.map((key) => {
                const linked = flowsForKey(key.id);

                return (
                  <TR key={key.id}>
                    <TD>
                      <span className="block font-medium">{key.name}</span>
                      <span className="mt-0.5 block text-[12px] text-muted-foreground">
                        {k.created.replace(
                          "{date}",
                          formatDate(key.createdAt, locale)
                        )}
                      </span>
                    </TD>
                    <TD>
                      <span className="flex items-center gap-1">
                        <code className="font-mono text-[12.5px] text-muted-foreground">
                          {key.masked}
                        </code>
                        <CopyButton value={key.masked} tone="light" />
                      </span>
                    </TD>
                    <TD>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap",
                          permissionClasses[key.permission]
                        )}
                      >
                        {k.permission[key.permission]}
                      </span>
                    </TD>
                    <TD className="text-muted-foreground">
                      {linked.length === 0
                        ? k.flowsNone
                        : linked.map((flow) => flow.name).join(", ")}
                    </TD>
                    <TD className="whitespace-nowrap text-muted-foreground">
                      {key.lastUsedAt
                        ? formatRelative(key.lastUsedAt, locale)
                        : k.never}
                    </TD>
                    <TD align="right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                        onClick={() => setRevoking(key)}
                      >
                        {k.revoke}
                      </Button>
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </TableWrap>
      </Card>

      <ApiKeyCreateModal open={creating} onClose={() => setCreating(false)} />

      <Modal
        open={revoking !== null}
        onClose={() => setRevoking(null)}
        title={k.revokeModal.title}
        description={k.revokeModal.description}
        footer={
          <>
            <Button variant="ghost" onClick={() => setRevoking(null)}>
              {k.revokeModal.cancel}
            </Button>
            <Button variant="danger" onClick={confirmRevoke}>
              {k.revokeModal.confirm}
            </Button>
          </>
        }
      >
        <Notice
          icon={TriangleAlert}
          tone="danger"
          title={k.revokeModal.warningTitle.replace(
            "{name}",
            revoking?.name ?? ""
          )}
        >
          {k.revokeModal.warningBody}
        </Notice>
      </Modal>
    </div>
  );
}
