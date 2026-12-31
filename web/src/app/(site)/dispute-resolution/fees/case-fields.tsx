"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import {
  CURRENCIES,
  formatMoney,
  MECHANISMS,
  quoteIn,
  valueCase,
  type Currency,
  type FeeSchedule,
  type Mechanism,
} from "@/lib/fee-schedule";

// The questions every fee calculator asks, and the fee that follows. Shared
// by the Fees page and the recalculation page in the ODR section.

export interface Inputs {
  currency: Currency;
  basis: "amount" | "valuation";
  // Digits only, shown grouped. Rupees apart from dollars and pounds, so that
  // changing currency never turns ₹10,00,000 into $10,00,000.
  amount: string;
  foreignAmount: string;
  arbitrators: 1 | 3;
  fastTrack: boolean;
  // Counts are kept as typed, so a box can be cleared while editing.
  nature: number;
  parties: string;
  documents: string;
  witnesses: string;
  experts: string;
  questions: string;
  agreements: string;
  inspection: boolean;
  // A figure attached to the dispute, which replaces the points.
  figure: "none" | "monthly" | "property";
  monthly: string;
  arrears: string;
  market: string;
  moneyClaim: string;
  sittings: string;
  mediationSittings: string;
}

const START: Inputs = {
  currency: "INR",
  basis: "amount",
  amount: "1000000",
  foreignAmount: "50000",
  arbitrators: 1,
  fastTrack: false,
  nature: 0,
  parties: "2",
  documents: "25",
  witnesses: "0",
  experts: "0",
  questions: "3",
  agreements: "1",
  inspection: false,
  figure: "none",
  monthly: "",
  arrears: "",
  market: "",
  moneyClaim: "",
  sittings: "",
  mediationSittings: "",
};

export type Change = (change: Partial<Inputs>) => void;

export function useInputs(): [Inputs, Change] {
  const [inputs, setInputs] = useState(START);
  return [inputs, (change) => setInputs((current) => ({ ...current, ...change }))];
}

export const mechanismLabel = (id: Mechanism) => MECHANISMS.find((m) => m.id === id)!.label;

// Mediation, conciliation and Lok Adalat have one neutral on one track.
export const hasTribunal = (id: Mechanism) => id === "arbitration" || id === "arb-med-arb" || id === "med-arb" || id === "emergency";
const hasFastTrack = (id: Mechanism) => hasTribunal(id) && id !== "emergency";

/** The amount the fee is charged on, and the fee, for what was entered. */
export function assess(v: Inputs, mechanism: Mechanism, schedule: FeeSchedule) {
  const { currency } = v;
  const valued = v.basis === "valuation";
  const byPoints = valueCase(
    {
      nature: v.nature,
      parties: Number(v.parties),
      documents: Number(v.documents),
      witnesses: Number(v.witnesses),
      experts: Number(v.experts),
      questions: Number(v.questions),
      agreements: Number(v.agreements),
      inspection: v.inspection,
    },
    schedule.points,
  );
  // Points are worth rupees; the other figures are typed in the chosen currency.
  const pointsValue = currency === "INR" ? byPoints.valuation : byPoints.valuation / schedule.international.rupeesPerUnit;
  // A salary, rent or price attached to the dispute replaces the points; a
  // money claim in the same matter counts if it is higher.
  const attached = v.figure === "monthly" ? Number(v.monthly) * 12 + Number(v.arrears) : v.figure === "property" ? Number(v.market) : 0;
  const claim = Number(v.moneyClaim);
  const known = Number(currency === "INR" ? v.amount : v.foreignAmount);
  const amount = valued ? Math.max(attached || pointsValue, claim) : known;
  const usesPoints = valued && !attached && claim <= pointsValue;
  const options = { arbitrators: hasTribunal(mechanism) ? v.arbitrators : (1 as const), fastTrack: hasFastTrack(mechanism) && v.fastTrack };
  const quote = quoteIn(currency, mechanism, amount, options, schedule);

  const money = (n: number) => formatMoney(n, currency);
  // For the Secretariat: what was entered, line by line.
  const entered = [
    `${valued ? "Case valuation" : "Amount in dispute"}: ${money(amount)}`,
    ...(hasTribunal(mechanism) ? [`Tribunal: ${options.arbitrators === 1 ? "Sole arbitrator" : "Three arbitrators"}`] : []),
    ...(hasFastTrack(mechanism) ? [`Procedure: ${options.fastTrack ? "Fast track" : "Regular"}`] : []),
    ...(usesPoints ? byPoints.lines.slice(1).map((line) => `${line.label}: ${line.detail} (${line.points} points)`) : []),
    ...(valued && v.figure === "monthly" ? [`Monthly salary or rent: ${money(Number(v.monthly))}; arrears: ${money(Number(v.arrears))}`] : []),
    ...(valued && v.figure === "property" ? [`Current market value of property: ${money(Number(v.market))}`] : []),
    ...(valued && claim ? [`Money claim in the same matter: ${money(claim)}`] : []),
  ];
  return { valued, byPoints, usesPoints, amount, options, quote, money, entered };
}

export const labelClass = "font-body text-sm font-medium text-text";
export const inputClass =
  "mt-2 w-full rounded-md border border-border bg-canvas px-4 py-2.5 font-body text-text outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function Toggle<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-2 inline-flex flex-wrap rounded-md border border-border bg-canvas p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded px-3 py-1.5 text-left font-body text-sm transition-colors",
              value === option.value ? "bg-primary text-primary-foreground" : "text-text-muted hover:text-text",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const digits = (value: string) => value.replace(/[^0-9]/g, "").slice(0, 13);

/** A whole number; with a currency, an amount of money grouped its way. */
export function NumberField({
  label,
  value,
  onChange,
  placeholder,
  currency,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  currency?: Currency;
}) {
  const id = useId();
  const { symbol, locale } = CURRENCIES.find((c) => c.id === (currency ?? "INR"))!;
  return (
    <div className="flex min-w-0 flex-col justify-end">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        {currency && (
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-4 mt-2 flex items-center font-body text-text-muted">
            {symbol}
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={value ? new Intl.NumberFormat(locale).format(Number(value)) : ""}
          placeholder={placeholder}
          onChange={(event) => onChange(digits(event.target.value))}
          className={cn(inputClass, currency && "pl-9")}
        />
      </div>
    </div>
  );
}

export function Row({ label, amount, strong }: { label: string; amount: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className={cn("text-left font-body text-sm", strong ? "font-medium text-text" : "text-text-muted")}>{label}</dt>
      <dd className="shrink-0 font-mono text-sm tabular-nums text-text">{amount}</dd>
    </div>
  );
}

export function CurrencyToggle({ value, onChange, only }: { value: Currency; onChange: (currency: Currency) => void; only?: Currency[] }) {
  return (
    <div role="group" aria-label="Currency" translate="no" className="inline-flex rounded-md border border-border bg-canvas p-1">
      {CURRENCIES.filter(({ id }) => !only || only.includes(id)).map(({ id, symbol }) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn(
            "rounded px-3 py-1.5 font-body text-sm whitespace-nowrap transition-colors",
            value === id ? "bg-primary text-primary-foreground" : "text-text-muted hover:text-text",
          )}
        >
          {symbol} {id}
        </button>
      ))}
    </div>
  );
}

/** The amount, or the details a case valuation is worked out from. */
export function CaseFields({ v, set, schedule }: { v: Inputs; set: Change; schedule: FeeSchedule }) {
  const natureId = useId();
  const { currency } = v;
  const foreign = currency !== "INR";
  return (
    <>
      <Toggle
        legend="Amount in dispute"
        value={v.basis}
        onChange={(basis) => set({ basis })}
        options={[
          { value: "amount", label: "Amount is known" },
          { value: "valuation", label: "Cannot be calculated in money" },
        ]}
      />
      <div className="mt-6">
        {v.basis === "amount" ? (
          <NumberField label="Amount in dispute" currency={currency} value={foreign ? v.foreignAmount : v.amount} placeholder={foreign ? "e.g. 50,000" : "e.g. 10,00,000"} onChange={(value) => set(foreign ? { foreignAmount: value } : { amount: value })} />
        ) : (
          <div className="flex flex-col gap-6">
            <Toggle
              legend="Is a salary, rent or price attached to the dispute?"
              value={v.figure}
              onChange={(figure) => set({ figure })}
              options={[
                { value: "none", label: "No" },
                { value: "monthly", label: "Salary or rent" },
                { value: "property", label: "Property" },
              ]}
            />
            {v.figure === "monthly" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Salary or rent for a month" currency={currency} value={v.monthly} onChange={(monthly) => set({ monthly })} />
                <NumberField label="Arrears, if any" currency={currency} value={v.arrears} onChange={(arrears) => set({ arrears })} />
              </div>
            )}
            {v.figure === "property" && (
              <NumberField label="Current market value of the property" currency={currency} value={v.market} onChange={(market) => set({ market })} />
            )}
            {v.figure === "none" && (
              <>
                <div>
                  <label htmlFor={natureId} className={labelClass}>
                    Nature of the dispute
                  </label>
                  <select
                    id={natureId}
                    value={v.nature}
                    onChange={(event) => set({ nature: Number(event.target.value) })}
                    className={inputClass}
                  >
                    {schedule.points.nature.map((nature, i) => (
                      <option key={nature.label} value={i}>
                        {nature.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <NumberField label="Number of parties" value={v.parties} onChange={(parties) => set({ parties })} />
                  <NumberField label="Documents (estimate)" value={v.documents} onChange={(documents) => set({ documents })} />
                  <NumberField label="Ordinary witnesses, all sides" value={v.witnesses} onChange={(witnesses) => set({ witnesses })} />
                  <NumberField label="Expert witnesses, all sides" value={v.experts} onChange={(experts) => set({ experts })} />
                  <NumberField label="Questions to be decided" value={v.questions} onChange={(questions) => set({ questions })} />
                  <NumberField label="Connected agreements" value={v.agreements} onChange={(agreements) => set({ agreements })} />
                </div>
                <Toggle
                  legend="Site inspection or technical examination"
                  value={v.inspection ? "yes" : "no"}
                  onChange={(value) => set({ inspection: value === "yes" })}
                  options={[
                    { value: "no", label: "Not required" },
                    { value: "yes", label: "Required" },
                  ]}
                />
              </>
            )}
            <NumberField
              label="Money claim in the same matter, if any"
              currency={currency}
              value={v.moneyClaim}
              onChange={(moneyClaim) => set({ moneyClaim })}
            />
          </div>
        )}
      </div>
    </>
  );
}

/** Tribunal and track, for the mechanisms that have a choice. */
export function TribunalFields({ v, set, mechanism }: { v: Inputs; set: Change; mechanism: Mechanism }) {
  if (!hasTribunal(mechanism)) return null;
  return (
    <div className="flex flex-wrap gap-6">
      <Toggle
        legend="Arbitral tribunal"
        value={v.arbitrators}
        onChange={(arbitrators) => set({ arbitrators })}
        options={[
          { value: 1, label: "Sole arbitrator" },
          { value: 3, label: "Three arbitrators" },
        ]}
      />
      {hasFastTrack(mechanism) && (
        <Toggle
          legend="Procedure"
          value={v.fastTrack ? "fast" : "regular"}
          onChange={(value) => set({ fastTrack: value === "fast" })}
          options={[
            { value: "regular", label: "Regular" },
            { value: "fast", label: "Fast track" },
          ]}
        />
      )}
    </div>
  );
}
