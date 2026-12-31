"use client";

import { createContext, useContext, useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { keepFeeDetails } from "@/lib/fee-details";
import { chargeIn, MECHANISMS, quoteIn, type FeeQuote, type FeeSchedule, type Mechanism } from "@/lib/fee-schedule";
import {
  assess,
  CaseFields,
  CurrencyToggle,
  inputClass,
  labelClass,
  mechanismLabel,
  NumberField,
  Row,
  TribunalFields,
  useInputs,
} from "./case-fields";

// What a visitor has entered is shared by the tabs, so moving from
// Arbitration to Arb-Med-Arb compares the same dispute.
const FeeInputs = createContext<ReturnType<typeof useInputs> | null>(null);

export function FeeInputsProvider({ children }: { children: ReactNode }) {
  return <FeeInputs.Provider value={useInputs()}>{children}</FeeInputs.Provider>;
}

const COMPARED: Mechanism[] = ["mediation", "arb-med-arb", "arbitration", "med-arb"];

function totalLabel(mechanism: Mechanism, quote: FeeQuote) {
  return quote.settledTotal === undefined ? `${mechanismLabel(mechanism)} · total` : "Total, if not settled in mediation";
}

/**
 * `international` is the calculator of the International tab: dollars or
 * pounds only, with the mechanism chosen inside it.
 */
export function FeeCalculator({
  schedule,
  mechanism: fixed = "arbitration",
  international = false,
}: {
  schedule: FeeSchedule;
  mechanism?: Mechanism;
  international?: boolean;
}) {
  const own = useInputs();
  const [entered, set] = useContext(FeeInputs) ?? own;
  const [chosen, setChosen] = useState<Mechanism>(fixed);
  const mechanismId = useId();
  const mechanism = international ? chosen : fixed;
  const v = international && entered.currency === "INR" ? { ...entered, currency: "USD" as const } : entered;
  const foreign = v.currency !== "INR";
  const { valued, byPoints, usesPoints, amount, options, quote, money, entered: enteredLines } = assess(v, mechanism, schedule);
  const shown = amount > 0;

  // Med-Arb has two neutrals in turn: one mediator, then the tribunal.
  const twoStages = mechanism === "med-arb";
  const neutrals = options.arbitrators;
  const sittings = Number(v.sittings);
  const mediationSittings = twoStages ? Number(v.mediationSittings) : 0;
  const sittingCharge = chargeIn(v.currency, schedule.sittingCharge, schedule);
  const sittingCharges = (sittings * neutrals + mediationSittings) * sittingCharge;

  function fileThis() {
    const lines = [
      `Mechanism: ${mechanismLabel(mechanism)}`,
      ...(foreign ? [`Currency: ${v.currency} (international, indicative)`] : []),
      ...enteredLines,
      ...(sittingCharges ? [`Expected sittings: ${sittings + mediationSittings}; sitting charges: ${money(sittingCharges)}`] : []),
      ...quote.lines.map((line) => `${line.label}: ${money(line.amount)}`),
      `Tax: ${money(quote.tax)}`,
      `${quote.settledTotal === undefined ? "Total" : "Total, if not settled in mediation"}: ${money(quote.total)}`,
    ];
    keepFeeDetails({ amount: money(amount), summary: lines.join("\n") });
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-5 sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-border pb-6">
        {international ? (
          <div className="min-w-0 flex-1 basis-48">
            <label htmlFor={mechanismId} className={labelClass}>
              Mechanism
            </label>
            <select id={mechanismId} value={chosen} onChange={(event) => setChosen(event.target.value as Mechanism)} className={inputClass}>
              {MECHANISMS.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="py-2 font-heading text-base font-semibold text-text">{mechanismLabel(mechanism)}</p>
        )}
        <div className="ml-auto">
          <CurrencyToggle value={v.currency} onChange={(currency) => set({ currency })} only={international ? ["USD", "GBP"] : undefined} />
        </div>
      </div>

      <CaseFields v={v} set={set} schedule={schedule} />

      <div className="mt-6 empty:hidden">
        <TribunalFields v={v} set={set} mechanism={mechanism} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {twoStages && (
          <NumberField
            label="Expected mediation sittings, online or local (optional)"
            value={v.mediationSittings}
            onChange={(value) => set({ mediationSittings: value.slice(0, 4) })}
          />
        )}
        <NumberField
          label={twoStages ? "Expected arbitration sittings, online or local (optional)" : "Expected sittings, online or local (optional)"}
          value={v.sittings}
          onChange={(value) => set({ sittings: value.slice(0, 4) })}
        />
      </div>

      {!shown ? (
        <p className="mt-6 border-t border-border pt-6 text-left font-body text-sm text-text-muted">Enter the amount in dispute to see the fee.</p>
      ) : (
        <div aria-live="polite">
          {valued && (
            <div className="mt-6 border-t border-border pt-4">
              {usesPoints && (
                <dl className="divide-y divide-border">
                  {byPoints.lines.map((line) => (
                    <Row key={line.label} label={`${line.label}: ${line.detail}`} amount={String(line.points)} />
                  ))}
                  <Row label="Total points" amount={String(byPoints.points)} strong />
                </dl>
              )}
              <dl className={cn(usesPoints && "border-t border-border")}>
                <Row label="Case valuation" amount={money(amount)} strong />
              </dl>
            </div>
          )}

          <dl className="mt-6 divide-y divide-border border-t border-border">
            {quote.lines.map((line) => (
              <Row key={line.label} label={line.label} amount={money(line.amount)} />
            ))}
            <Row label="Tax" amount={money(quote.tax)} />
            {quote.settledTotal !== undefined && <Row label="Total, if settled in mediation" amount={money(quote.settledTotal)} strong />}
          </dl>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border pt-4">
            <span className="font-mono text-xs tracking-widest uppercase text-primary-ink">{totalLabel(mechanism, quote)}</span>
            <span className="font-mono text-2xl font-semibold tabular-nums text-text sm:text-3xl">{money(quote.total)}</span>
          </div>
          <p className="mt-3 text-left font-body text-sm text-text">
            This is about {((quote.total / amount) * 100).toFixed(1)}% of the {valued ? "case valuation" : "amount in dispute"}.
          </p>
          <p className="mt-2 text-left font-body text-sm text-text-muted">
            Deposited initially by the party who initiates the proceedings. The tribunal, or the parties in a settlement, decide who
            finally bears it. Sitting charges, travel, stay, venue and expert costs are additional.
          </p>

          {sittingCharges > 0 && (
            <dl className="mt-4 rounded-md border border-border bg-canvas px-4">
              <Row
                label="Sitting charges, separate estimate"
                amount={`${twoStages ? `(${mediationSittings} + ${sittings} × ${neutrals})` : `${sittings} × ${neutrals}`} × ${money(sittingCharge)} = ${money(sittingCharges)}`}
              />
            </dl>
          )}

          <h4 className="mt-8 font-heading text-base font-semibold text-text">Amount due at each stage</h4>
          {quote.stages.map((group) => (
            <div key={group.when ?? "always"} className="mt-3">
              {group.when && <p className="text-left font-body text-sm font-medium text-primary-ink">{group.when}</p>}
              <dl className="divide-y divide-border">
                {group.payments.map((payment) => (
                  <Row key={payment.label} label={payment.label} amount={money(payment.amount)} />
                ))}
              </dl>
            </div>
          ))}
          <p className="mt-2 text-left font-body text-xs text-text-muted">
            {foreign
              ? "Indicative fee, to the nearest whole dollar or pound: the figures are the same in USD and GBP. It is confirmed in writing at registration."
              : "Amounts are shown to the nearest rupee."}
          </p>

          {valued && (
            <div className="mt-8">
              <h4 className="font-heading text-base font-semibold text-text">The same matter under each mechanism</h4>
              <dl className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {COMPARED.map((id) => (
                  <div key={id} className="rounded-md border border-border bg-canvas px-3 py-3">
                    <dt className="text-left font-body text-xs text-text-muted">
                      {mechanismLabel(id)}
                      {id === "med-arb" && ", if not settled"}
                    </dt>
                    <dd className="mt-1 text-left font-mono text-sm font-semibold tabular-nums text-text">
                      {money(quoteIn(v.currency, id, amount, { arbitrators: v.arbitrators, fastTrack: v.fastTrack }, schedule).total)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <Link
            href="/odr/file"
            onClick={fileThis}
            className="mt-8 inline-flex rounded-full bg-primary px-5 py-2.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            File with these details
          </Link>
        </div>
      )}
    </div>
  );
}
