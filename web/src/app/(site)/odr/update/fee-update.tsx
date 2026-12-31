"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { MECHANISMS, type FeeSchedule, type Mechanism } from "@/lib/fee-schedule";
import {
  assess,
  CaseFields,
  CurrencyToggle,
  inputClass,
  labelClass,
  Row,
  TribunalFields,
  useInputs,
  type Change,
  type Inputs,
} from "@/app/(site)/dispute-resolution/fees/case-fields";

// "When parties, documents, witnesses or experts are added later in the ODR
// portal, recalculate automatically" (client, 27 Dec 2026). The portal has no
// case accounts yet, so the party enters the details as filed beside the
// details now; the difference appears as they type and goes to the
// Secretariat with the form below.
export function FeeUpdate({ schedule, children }: { schedule: FeeSchedule; children: ReactNode }) {
  const [mechanism, setMechanism] = useState<Mechanism>("arbitration");
  const mechanismId = useId();
  const [filed, setFiled] = useInputs();
  // Only what differs is kept, so "now" follows "as filed" until it is changed.
  const [changes, setChanges] = useState<Partial<Inputs>>({});
  const now: Inputs = { ...filed, ...changes };
  const setNow: Change = (change) => setChanges((current) => ({ ...current, ...change }));
  // The currency, basis, and tribunal belong to the case, not to one side of it.
  const setCase: Change = (change) => {
    setFiled(change);
    setChanges((current) => Object.fromEntries(Object.entries(current).filter(([key]) => !(key in change))));
  };

  const before = assess(filed, mechanism, schedule);
  const after = assess(now, mechanism, schedule);
  const complete = before.amount > 0 && after.amount > 0;
  const extra = Math.max(0, after.quote.total - before.quote.total);
  const money = after.money;
  const medArb = after.quote.settledTotal !== undefined;

  const summary = [
    `Mechanism: ${MECHANISMS.find((m) => m.id === mechanism)!.label}`,
    "As filed:",
    ...before.entered.map((line) => `  ${line}`),
    `  Fee: ${money(before.quote.total)}`,
    "Now:",
    ...after.entered.map((line) => `  ${line}`),
    `  Fee: ${money(after.quote.total)}`,
    `Additional fee: ${money(extra)}`,
  ].join("\n");

  // The form below is uncontrolled: write the latest calculation into it.
  const form = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const field = form.current?.querySelector<HTMLTextAreaElement>('[name="feeDetails"]');
    if (field) field.value = complete ? summary : "";
  }, [complete, summary]);

  return (
    <>
      <div className="rounded-lg border border-border bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="min-w-0 flex-1 basis-48 sm:max-w-xs">
            <label htmlFor={mechanismId} className={labelClass}>
              Mechanism
            </label>
            <select id={mechanismId} value={mechanism} onChange={(event) => setMechanism(event.target.value as Mechanism)} className={inputClass}>
              {MECHANISMS.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="ml-auto">
            <CurrencyToggle value={filed.currency} onChange={(currency) => setCase({ currency })} />
          </div>
        </div>
        <div className="mt-6 empty:hidden">
          <TribunalFields v={filed} set={setCase} mechanism={mechanism} />
        </div>

        <div className="mt-8 grid gap-8 border-t border-border pt-8 lg:grid-cols-2 lg:gap-12">
          <section className="min-w-0">
            <h2 className="mb-5 font-heading text-lg font-semibold text-text">As filed</h2>
            <CaseFields v={filed} set={setFiled} schedule={schedule} />
          </section>
          <section className="min-w-0 border-t border-border pt-8 lg:border-t-0 lg:pt-0">
            <h2 className="mb-5 font-heading text-lg font-semibold text-text">Now</h2>
            <CaseFields v={now} set={setNow} schedule={schedule} />
          </section>
        </div>

        <div aria-live="polite" className="mt-8 border-t border-border pt-4">
          {!complete ? (
            <p className="pt-2 text-left font-body text-sm text-text-muted">Enter the amount in dispute to see the fee.</p>
          ) : (
            <>
              <dl className="divide-y divide-border">
                {(before.valued || after.valued) && (
                  <>
                    <Row label="Value of the dispute as filed" amount={money(before.amount)} />
                    <Row label="Value of the dispute now" amount={money(after.amount)} />
                  </>
                )}
                <Row label="Total fee as filed" amount={money(before.quote.total)} />
                <Row label="Total fee now" amount={money(after.quote.total)} />
              </dl>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border pt-4">
                <span className="font-mono text-xs tracking-widest uppercase text-primary-ink">Additional fee</span>
                <span className="font-mono text-2xl font-semibold tabular-nums text-text sm:text-3xl">{money(extra)}</span>
              </div>
              <p className="mt-3 text-left font-body text-sm text-text-muted">
                {extra === 0
                  ? "No additional fee is payable on these details."
                  : after.valued
                    ? "Payable before the next stage of the proceedings."
                    : "Payable before the increased claim is considered."}
              </p>
              {medArb && (
                <p className="mt-2 text-left font-body text-sm text-text-muted">
                  For Med-Arb, both totals assume that the matter is not settled in mediation.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div ref={form} className="mx-auto mt-14 max-w-2xl">
        <h2 className="font-heading text-xl font-semibold text-text">Send the change to the Secretariat</h2>
        <p className="mt-2 mb-8 text-left font-body text-sm text-text-muted">
          The calculation above is added to the form. The Secretariat confirms the additional fee in writing.
        </p>
        {children}
      </div>
    </>
  );
}
