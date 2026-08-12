"use client";

import { useState } from "react";
import { Check, MailPlus, Plus, UserCheck, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { team, teamStats } from "@/lib/mock";
import type { TeamRole } from "@/lib/types";
import { cn, formatRelative } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { StatCard } from "@/components/ui/stat-card";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

const ROLES: TeamRole[] = ["owner", "admin", "member"];

/** Rôles proposés à l'invitation : on ne nomme pas un second propriétaire. */
const INVITABLE: TeamRole[] = ["admin", "member"];

export function TeamView() {
  const { d, locale } = useI18n();
  const { toast } = useToast();
  const t = d.dash.settings.team;

  const [roles, setRoles] = useState<Record<string, TeamRole>>(() =>
    Object.fromEntries(team.map((member) => [member.id, member.role]))
  );
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<TeamRole>("member");

  function changeRole(id: string, role: TeamRole) {
    setRoles((previous) => ({ ...previous, [id]: role }));
    toast({ title: t.roleToast, description: t.roleToastHint });
  }

  function remove() {
    toast({ title: t.removeToast, description: t.removeToastHint });
  }

  function submitInvite() {
    toast({
      title: t.inviteModal.toast,
      description: t.inviteModal.toastHint,
      variant: "success",
    });
    closeInvite();
  }

  function closeInvite() {
    setEmail("");
    setInviteRole("member");
    setInviting(false);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Users}
          label={t.stats.total}
          value={String(teamStats.total)}
        />
        <StatCard
          icon={UserCheck}
          label={t.stats.active}
          value={String(teamStats.active)}
        />
        <StatCard
          icon={MailPlus}
          label={t.stats.invited}
          value={String(teamStats.invited)}
        />
      </div>

      <Card className="overflow-hidden">
        <CardHeader title={t.title} subtitle={t.hint} />

        <div className="px-5 pb-4">
          <Button onClick={() => setInviting(true)}>
            <Plus className="size-4" />
            {t.invite}
          </Button>
        </div>

        <TableWrap>
          <Table minWidth="min-w-[46rem]">
            <THead>
              <TH>{t.columns.member}</TH>
              <TH>{t.columns.role}</TH>
              <TH>{t.columns.status}</TH>
              <TH>{t.columns.lastActive}</TH>
              <TH align="right"> </TH>
            </THead>
            <TBody>
              {team.map((member) => {
                const role = roles[member.id];
                const owner = member.role === "owner";

                return (
                  <TR key={member.id}>
                    <TD>
                      <span className="flex items-center gap-3">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-[11px] font-semibold text-foreground">
                          {member.initials}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-medium">
                            {member.name}
                          </span>
                          <span className="block truncate text-[12px] text-muted-foreground">
                            {member.email}
                          </span>
                        </span>
                      </span>
                    </TD>
                    <TD>
                      {owner ? (
                        // Le propriétaire ne peut pas se rétrograder : le
                        // champ devient une simple étiquette.
                        <span
                          className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 text-[11.5px] font-medium text-accent-deep"
                          title={t.ownerLocked}
                        >
                          {t.roles.owner}
                        </span>
                      ) : (
                        <Select
                          value={role}
                          onChange={(event) =>
                            changeRole(member.id, event.target.value as TeamRole)
                          }
                          aria-label={t.columns.role}
                          className="h-8 w-36 py-0 text-[13px]"
                        >
                          {ROLES.filter((value) => value !== "owner").map(
                            (value) => (
                              <option key={value} value={value}>
                                {t.roles[value]}
                              </option>
                            )
                          )}
                        </Select>
                      )}
                    </TD>
                    <TD>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium",
                          member.status === "active"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                        )}
                      >
                        {t.status[member.status]}
                      </span>
                    </TD>
                    <TD className="whitespace-nowrap text-muted-foreground">
                      {member.lastActiveAt
                        ? formatRelative(member.lastActiveAt, locale)
                        : t.pendingInvite}
                    </TD>
                    <TD align="right">
                      {!owner && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                          onClick={remove}
                        >
                          {t.remove}
                        </Button>
                      )}
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </TableWrap>
      </Card>

      <Modal
        open={inviting}
        onClose={closeInvite}
        title={t.inviteModal.title}
        description={t.inviteModal.description}
        footer={
          <>
            <Button variant="ghost" onClick={closeInvite}>
              {t.inviteModal.cancel}
            </Button>
            <Button onClick={submitInvite} disabled={!email.includes("@")}>
              {t.inviteModal.submit}
            </Button>
          </>
        }
      >
        <div className="space-y-5">
          <Field label={t.inviteModal.email} htmlFor="invite-email">
            <Input
              id="invite-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.inviteModal.emailPlaceholder}
            />
          </Field>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-foreground">
              {t.inviteModal.role}
            </span>
            <div className="grid gap-2 sm:grid-cols-2">
              {INVITABLE.map((value) => {
                const active = inviteRole === value;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setInviteRole(value)}
                    className={cn(
                      "flex cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-colors",
                      active
                        ? "border-accent bg-accent-soft/50 ring-1 ring-accent/30"
                        : "border-border hover:border-accent/40"
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold tracking-tight text-foreground">
                        {t.roles[value]}
                      </span>
                      <span
                        className={cn(
                          "grid size-4 shrink-0 place-items-center rounded-full border transition-colors",
                          active
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border"
                        )}
                      >
                        {active && <Check className="size-2.5" />}
                      </span>
                    </span>
                    <span className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
                      {t.roleHints[value]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
