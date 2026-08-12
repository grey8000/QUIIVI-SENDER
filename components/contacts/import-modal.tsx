"use client";

import { useState } from "react";
import { CheckCircle2, FileSpreadsheet, UploadCloud } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { contactLists } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { Modal } from "@/components/ui/modal";
import { Stepper } from "@/components/ui/stepper";
import { useToast } from "@/components/ui/toast";

/** Colonnes « détectées » dans le fichier, avec la correspondance devinée. */
const DETECTED = [
  { column: "prenom", field: "firstName" },
  { column: "nom", field: "lastName" },
  { column: "telephone", field: "phone" },
  { column: "email", field: "email" },
  { column: "ville", field: "city" },
  { column: "source", field: "ignore" },
];

const FIELDS = [
  "firstName",
  "lastName",
  "phone",
  "email",
  "city",
  "ignore",
] as const;

export function ImportModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { d } = useI18n();
  const { toast } = useToast();
  const t = d.dash.contacts.importModal;

  const [step, setStep] = useState(0);
  const [mapping, setMapping] = useState<Record<string, string>>(() =>
    Object.fromEntries(DETECTED.map((row) => [row.column, row.field]))
  );
  const [listId, setListId] = useState("");

  const steps = [t.steps.file, t.steps.mapping, t.steps.done];

  function close() {
    onClose();
    // L'assistant repart de zéro à la prochaine ouverture.
    setStep(0);
    setListId("");
  }

  function finish() {
    toast({ title: t.toast, description: t.toastHint, variant: "success" });
    close();
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={t.title}
      size="lg"
      footer={
        step === 2 ? (
          <Button onClick={finish}>{t.finish}</Button>
        ) : (
          <>
            <Button
              variant="ghost"
              onClick={() => (step === 0 ? close() : setStep(step - 1))}
            >
              {step === 0 ? d.dash.templates.form.cancel : t.back}
            </Button>
            <Button onClick={() => setStep(step + 1)}>
              {step === 1 ? t.start : t.next}
            </Button>
          </>
        )
      }
    >
      <Stepper steps={steps} current={step} className="mb-6" />

      {step === 0 && (
        <div className="space-y-4">
          <FileDropzone
            icon={UploadCloud}
            title={t.dropTitle}
            hint={t.dropHint}
            onPick={() => setStep(1)}
          />
          <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 px-4 py-3">
            <FileSpreadsheet className="size-4 shrink-0 text-accent" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-foreground">
                {t.fileName}
              </p>
              <p className="text-[12px] text-muted-foreground">{t.fileMeta}</p>
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <p className="text-[13px] font-medium text-foreground">
              {t.mappingTitle}
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              {t.mappingHint}
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="grid grid-cols-2 gap-3 border-b border-border bg-muted/40 px-4 py-2 text-[11px] font-medium text-muted-foreground">
              <span>{t.columnFile}</span>
              <span>{t.columnField}</span>
            </div>
            {DETECTED.map((row) => (
              <div
                key={row.column}
                className="grid grid-cols-2 items-center gap-3 border-b border-border px-4 py-2.5 last:border-b-0"
              >
                <span className="truncate font-mono text-[12.5px] text-foreground">
                  {row.column}
                </span>
                <Select
                  value={mapping[row.column]}
                  onChange={(event) =>
                    setMapping((prev) => ({
                      ...prev,
                      [row.column]: event.target.value,
                    }))
                  }
                  className="h-8 py-0 text-[12.5px]"
                >
                  {FIELDS.map((field) => (
                    <option key={field} value={field}>
                      {field === "ignore" ? t.ignore : t.fields[field]}
                    </option>
                  ))}
                </Select>
              </div>
            ))}
          </div>

          <Field
            label={t.addToList}
            htmlFor="import-list"
            hint={t.addToListHint}
          >
            <Select
              id="import-list"
              value={listId}
              onChange={(event) => setListId(event.target.value)}
            >
              <option value="">{t.none}</option>
              {contactLists.map((list) => (
                <option key={list.id} value={list.id}>
                  {list.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col items-center py-6 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <CheckCircle2 className="size-6" />
          </span>
          <p className="mt-4 text-[15px] font-semibold tracking-tight text-foreground">
            {t.doneTitle}
          </p>
          <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
            {t.doneBody}
          </p>
          <p className="mt-4 rounded-lg bg-muted/60 px-3 py-2 text-[12px] text-muted-foreground">
            {t.doneNote}
          </p>
        </div>
      )}
    </Modal>
  );
}
