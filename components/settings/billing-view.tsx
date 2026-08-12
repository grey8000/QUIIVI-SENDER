"use client";

import { useState } from "react";
import { CreditCard, Download, Send, Tag, Wallet } from "lucide-react";
import { useCredits } from "@/lib/credits";
import { useI18n } from "@/lib/i18n";
import {
  billingStats,
  invoices,
  paymentMethod,
  TOP_UP_PRESETS,
} from "@/lib/mock";
import { PRICING } from "@/lib/types";
import { cn, formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/field";
import { Modal } from "@/components/ui/modal";
import { StatCard } from "@/components/ui/stat-card";
import { Table, TBody, TD, TH, THead, TR, TableWrap } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

export function BillingView() {
  const { d, locale } = useI18n();
  const { balance, topUp } = useCredits();
  const { toast } = useToast();
  const t = d.dash.settings.billing;

  const [preset, setPreset] = useState<number | null>(50);
  const [custom, setCustom] = useState("");
  const [confirming, setConfirming] = useState(false);

  // Un preset et un montant libre sont exclusifs : le dernier saisi gagne.
  const amount = preset ?? Number(custom.replace(",", "."));
  const validAmount = Number.isFinite(amount) && amount >= 10;

  function confirm() {
    topUp(amount);
    setConfirming(false);
    toast({
      title: t.topUp.toast,
      description: t.topUp.toastHint,
      variant: "success",
    });
  }

  const pricingRows = [
    {
      label: t.pricing.smsStandard,
      price: PRICING.smsStandard,
      replies: true,
      sender: t.pricing.senderShort,
    },
    {
      label: t.pricing.smsPremium,
      price: PRICING.smsPremium,
      replies: false,
      sender: t.pricing.senderCustom,
    },
    {
      label: t.pricing.mms,
      price: PRICING.mms,
      replies: true,
      sender: t.pricing.senderShort,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Wallet}
          tone="accent"
          label={t.stats.balance}
          value={formatCurrency(balance, locale)}
          hint={t.stats.balanceHint.replace(
            "{n}",
            formatNumber(Math.floor(balance / PRICING.smsStandard), locale)
          )}
        />
        <StatCard
          icon={CreditCard}
          label={t.stats.spent}
          value={formatCurrency(billingStats.spent30d, locale)}
          hint={t.stats.spentHint}
        />
        <StatCard
          icon={Send}
          label={t.stats.volume}
          value={formatNumber(billingStats.volume30d, locale)}
          hint={t.stats.volumeHint}
        />
        <StatCard
          icon={Tag}
          label={t.stats.average}
          value={formatCurrency(billingStats.unitPrice, locale, 3)}
          hint={t.stats.averageHint}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="min-w-0">
          <CardHeader title={t.topUp.title} subtitle={t.topUp.hint} />

          <div className="space-y-4 px-5 pb-5">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TOP_UP_PRESETS.map((value) => {
                const active = preset === value;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setPreset(value);
                      setCustom("");
                    }}
                    className={cn(
                      "cursor-pointer rounded-xl border py-3 text-[15px] font-semibold tracking-tight transition-colors",
                      active
                        ? "border-accent bg-accent-soft/60 text-accent-deep ring-1 ring-accent/30"
                        : "border-border text-foreground hover:border-accent/40"
                    )}
                  >
                    {formatCurrency(value, locale, 0)}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <div className="flex min-w-[12rem] flex-1 flex-col gap-1.5">
                <label
                  htmlFor="custom-amount"
                  className="text-[13px] font-medium text-foreground"
                >
                  {t.topUp.custom}
                </label>
                <div className="relative">
                  <Input
                    id="custom-amount"
                    inputMode="decimal"
                    value={custom}
                    placeholder="250"
                    onChange={(event) => {
                      setCustom(event.target.value);
                      setPreset(null);
                    }}
                    className="pr-8"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
                    €
                  </span>
                </div>
              </div>
              <Button
                onClick={() => setConfirming(true)}
                disabled={!validAmount}
                className="h-[38px]"
              >
                {t.topUp.submit}
              </Button>
            </div>
          </div>
        </Card>

        <Card className="min-w-0">
          <CardHeader title={t.method.title} />
          <div className="px-5 pb-5">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-card text-[11px] font-bold tracking-tight text-foreground shadow-xs">
                VISA
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[13.5px] text-foreground">
                  •••• •••• •••• {paymentMethod.last4}
                </p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  {t.method.expires.replace("{date}", paymentMethod.expiry)}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() =>
                toast({ title: t.method.toast, description: t.method.toastHint })
              }
            >
              {t.method.change}
            </Button>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardHeader title={t.pricing.title} subtitle={t.pricing.hint} />
        <TableWrap>
          <Table minWidth="min-w-[34rem]">
            <THead>
              <TH>{t.pricing.columns.type}</TH>
              <TH>{t.pricing.columns.price}</TH>
              <TH>{t.pricing.columns.replies}</TH>
              <TH>{t.pricing.columns.sender}</TH>
            </THead>
            <TBody>
              {pricingRows.map((row) => (
                <TR key={row.label}>
                  <TD className="font-medium">{row.label}</TD>
                  <TD className="font-mono whitespace-nowrap">
                    {formatCurrency(row.price, locale, 3)}
                  </TD>
                  <TD>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium",
                        row.replies
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {row.replies ? t.pricing.repliesYes : t.pricing.repliesNo}
                    </span>
                  </TD>
                  <TD className="text-muted-foreground">{row.sender}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </TableWrap>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader title={t.invoices.title} subtitle={t.invoices.hint} />
        <TableWrap>
          <Table minWidth="min-w-[36rem]">
            <THead>
              <TH>{t.invoices.columns.number}</TH>
              <TH>{t.invoices.columns.date}</TH>
              <TH>{t.invoices.columns.amount}</TH>
              <TH>{t.invoices.columns.status}</TH>
              <TH align="right"> </TH>
            </THead>
            <TBody>
              {invoices.map((invoice) => (
                <TR key={invoice.id}>
                  <TD className="font-mono whitespace-nowrap">
                    {invoice.number}
                  </TD>
                  <TD className="whitespace-nowrap text-muted-foreground">
                    {formatDate(invoice.issuedAt, locale)}
                  </TD>
                  <TD className="whitespace-nowrap">
                    {formatCurrency(invoice.amount, locale, 0)}
                  </TD>
                  <TD>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium",
                        invoice.status === "paid"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                      )}
                    >
                      {t.invoices.status[invoice.status]}
                    </span>
                  </TD>
                  <TD align="right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        toast({
                          title: t.invoices.toast,
                          description: t.invoices.toastHint,
                        })
                      }
                    >
                      <Download className="size-3.5" />
                      {t.invoices.download}
                    </Button>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </TableWrap>
      </Card>

      <Modal
        open={confirming}
        onClose={() => setConfirming(false)}
        title={t.topUp.modalTitle}
        description={t.topUp.modalDescription}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirming(false)}>
              {t.topUp.cancel}
            </Button>
            <Button onClick={confirm}>
              {t.topUp.confirm.replace(
                "{amount}",
                formatCurrency(validAmount ? amount : 0, locale, 0)
              )}
            </Button>
          </>
        }
      >
        <dl className="divide-y divide-border rounded-xl border border-border">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-[13px] text-muted-foreground">
              {t.topUp.amount}
            </dt>
            <dd className="text-[13.5px] font-semibold text-foreground">
              {formatCurrency(validAmount ? amount : 0, locale)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-[13px] text-muted-foreground">
              {t.topUp.method}
            </dt>
            <dd className="font-mono text-[13px] text-foreground">
              {paymentMethod.brand} •••• {paymentMethod.last4}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-[13px] text-muted-foreground">
              {t.topUp.newBalance}
            </dt>
            <dd className="text-[13.5px] font-semibold text-accent-deep">
              {formatCurrency(balance + (validAmount ? amount : 0), locale)}
            </dd>
          </div>
        </dl>
      </Modal>
    </div>
  );
}
