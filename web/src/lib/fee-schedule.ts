// The Adjudix Schedule of Fees — every rate, slab, percentage and point, and
// the formulas that use them (client's Final Update Instructions, 27 Dec
// 2026). The Fees page tables and every calculator read from here, so a rate
// changes in one place. Amounts are in rupees, percentages as written (10.5
// means 10.5%).

const LAKH = 100_000;
const CRORE = 100 * LAKH;

export interface Slab {
  from: number; // amount at which the slab starts
  to: number; // inclusive upper bound (Infinity for the last slab)
  base: number; // fee at `from`
  percent: number; // of the amount above `from`
  ceiling?: number; // the most the fee can be
}

export interface PointsTable {
  start: number;
  nature: { label: string; points: number }[];
  party: number; // each party after the first two
  documentsPer: number; // documents in one lot; the first lot is free
  documents: number; // each further lot, or part of one
  witness: number;
  expert: number;
  freeQuestions: number;
  question: number;
  agreement: number; // each agreement after the first
  inspection: number;
  rupeesPerPoint: number;
  minimum: number;
}

/** Every rate in one object — the shape the console's Schedule of Fees edits. */
export interface FeeSchedule {
  arbitratorSlabs: Slab[];
  adminSlabs: Slab[];
  filingSlabs: Slab[];
  lokAdalatSlabs: Slab[];
  /** Added to the arbitrator's fee on the fast track. */
  fastTrackPercent: number;
  /** Added to the whole arbitration total. */
  emergencyPercent: number;
  /** Arb-Med-Arb: the whole fee, and the arbitrator's part, against the regular ones. */
  arbMedArbPercent: number;
  arbMedArbArbitratorPercent: number;
  /** Mediation and conciliation, against the arbitration fee for one neutral. */
  mediationPercent: number;
  mediationCap: number;
  /** The Institute's part of the Lok Adalat fee, on which tax is charged. */
  lokAdalatInstitutePercent: number;
  /** On the filing and administrative fees. */
  taxPercent: number;
  /** On the arbitrator's, mediator's or conciliator's fee. */
  neutralTaxPercent: number;
  /** Shares of the arbitration fee due at each stage. */
  stages: {
    arbitration: number[];
    arbMedArb: { filing: number; mediation: number; settled: number; notSettled: number[]; noMediation: number[] };
    mediation: number[];
  };
  /** For each neutral, for each online or local sitting. */
  sittingCharge: number;
  /** Fees in US dollars and pounds sterling: the same figures in both. */
  international: {
    /** Rupees taken as one dollar, and as one pound, to find the slab. */
    rupeesPerUnit: number;
    /** Against the Indian fee for the same matter (client, 7 Dec 2026). */
    multiplier: number;
  };
  points: PointsTable;
  registration: { regular: { item: string; fee: number }[]; smallCause: { item: string; fee: number }[] };
  bandedFees: { bands: string[]; rows: { item: string; fees: number[]; smallCause: number }[] };
}

export const DEFAULT_FEE_SCHEDULE: FeeSchedule = {
  arbitratorSlabs: [
    { from: 0, to: 3 * LAKH, base: 24_000, percent: 0 },
    { from: 3 * LAKH, to: 5 * LAKH, base: 24_000, percent: 10.5 },
    { from: 5 * LAKH, to: 20 * LAKH, base: 45_000, percent: 3.5 },
    { from: 20 * LAKH, to: CRORE, base: 97_500, percent: 3 },
    { from: CRORE, to: 10 * CRORE, base: 337_500, percent: 1 },
    { from: 10 * CRORE, to: 20 * CRORE, base: 1_237_500, percent: 0.75 },
    { from: 20 * CRORE, to: Infinity, base: 1_987_500, percent: 0.5, ceiling: 3_000_000 },
  ],
  adminSlabs: [
    { from: 0, to: 3 * LAKH, base: 10_000, percent: 0 },
    { from: 3 * LAKH, to: 5 * LAKH, base: 10_000, percent: 2.5 },
    { from: 5 * LAKH, to: 25 * LAKH, base: 15_000, percent: 1.25 },
    { from: 25 * LAKH, to: CRORE, base: 40_000, percent: 0.75 },
    { from: CRORE, to: 10 * CRORE, base: 96_250, percent: 0.2 },
    { from: 10 * CRORE, to: 25 * CRORE, base: 276_250, percent: 0.125 },
    { from: 25 * CRORE, to: Infinity, base: 463_750, percent: 0.075, ceiling: 1_000_000 },
  ],
  filingSlabs: [
    { from: 0, to: 3 * LAKH, base: 2_500, percent: 0 },
    { from: 3 * LAKH, to: 5 * LAKH, base: 2_500, percent: 1.25 },
    { from: 5 * LAKH, to: Infinity, base: 5_000, percent: 0 },
  ],
  lokAdalatSlabs: [
    { from: 0, to: 10 * LAKH, base: 20_000, percent: 0 },
    { from: 10 * LAKH, to: 50 * LAKH, base: 20_000, percent: 0.25 },
    { from: 50 * LAKH, to: CRORE, base: 30_000, percent: 0.2 },
    { from: CRORE, to: 5 * CRORE, base: 40_000, percent: 0.025 },
    { from: 5 * CRORE, to: 10 * CRORE, base: 50_000, percent: 0.05 },
    { from: 10 * CRORE, to: 20 * CRORE, base: 75_000, percent: 0.025 },
    { from: 20 * CRORE, to: Infinity, base: 100_000, percent: 0 },
  ],
  fastTrackPercent: 15,
  emergencyPercent: 15,
  arbMedArbPercent: 120,
  arbMedArbArbitratorPercent: 110,
  mediationPercent: 40,
  mediationCap: 500_000,
  lokAdalatInstitutePercent: 20,
  taxPercent: 18,
  neutralTaxPercent: 0,
  stages: {
    arbitration: [25, 25, 25, 25],
    arbMedArb: { filing: 40, mediation: 20, settled: 60, notSettled: [30, 30], noMediation: [20, 20, 20] },
    mediation: [50, 50],
  },
  sittingCharge: 2_000,
  international: { rupeesPerUnit: 88, multiplier: 1.25 },
  points: {
    start: 12,
    nature: [
      { label: "Membership, or a single document or obligation", points: 0 },
      { label: "Individual employment, where no salary figure is available", points: 4 },
      { label: "Office in a society, trust or association", points: 12 },
      { label: "Office of a director or partner; non-compete; intellectual property", points: 30 },
      { label: "Control of a company or institution; joint venture", points: 200 },
    ],
    party: 2,
    documentsPer: 25,
    documents: 1,
    witness: 2,
    expert: 6,
    freeQuestions: 3,
    question: 1,
    agreement: 2,
    inspection: 4,
    rupeesPerPoint: 25_000,
    minimum: 3 * LAKH,
  },
  // The filing fee is in filingSlabs; these are the other registration
  // charges and additional fees, unchanged since October 2026.
  registration: {
    regular: [
      { item: "Consultation / orientation (if availed)", fee: 2_500 },
      { item: "Application — interpretation, correction, or additional award", fee: 3_500 },
      { item: "Scrutiny of award", fee: 3_500 },
    ],
    smallCause: [
      { item: "Consultation / orientation (if availed)", fee: 2_000 },
      { item: "Application — interpretation, correction, or additional award", fee: 2_500 },
      { item: "Scrutiny of award", fee: 2_500 },
    ],
  },
  bandedFees: {
    bands: ["Up to ₹25,00,000", "₹25,00,001 to ₹1,00,00,000", "Above ₹1,00,00,000"],
    rows: [
      { item: "Interpretation, correction, or additional award (per arbitrator)", fees: [10_000, 25_000, 50_000], smallCause: 5_000 },
      { item: "Scrutiny fee (per member)", fees: [15_000, 25_000, 50_000], smallCause: 7_500 },
    ],
  },
};

export const MECHANISMS = [
  { id: "arbitration", label: "Arbitration" },
  { id: "arb-med-arb", label: "Arb-Med-Arb" },
  { id: "med-arb", label: "Med-Arb" },
  { id: "mediation", label: "Mediation" },
  { id: "conciliation", label: "Conciliation" },
  { id: "emergency", label: "Emergency Arbitration" },
  { id: "lok-adalat", label: "Adjudix Lok Adalat" },
] as const;
export type Mechanism = (typeof MECHANISMS)[number]["id"];

/** Whole rupees, half up. Settles on paise first, so 53,107.5 never rounds down through float error. */
export function rupees(value: number) {
  return Math.round(Math.round(value * 100) / 100);
}

export function slabFee(amount: number, slabs: Slab[]) {
  const slab = slabs.find((s) => amount <= s.to) ?? slabs[slabs.length - 1];
  const fee = slab.base + (Math.max(0, amount - slab.from) * slab.percent) / 100;
  return slab.ceiling ? Math.min(fee, slab.ceiling) : fee;
}

export interface Line {
  label: string;
  amount: number;
}
/** Payments due one after another; `when` names the outcome they belong to. */
export interface StageGroup {
  when?: string;
  payments: Line[];
}
/** Exact amounts, unrounded: they add up precisely; round with rupees() to show. */
export interface FeeQuote {
  lines: Line[];
  tax: number;
  total: number;
  /** Total if the matter ends in mediation, where that is cheaper (Med-Arb). */
  settledTotal?: number;
  /** The first group is always payable; each further one is an alternative ending. */
  stages: StageGroup[];
}

export interface FeeOptions {
  arbitrators?: 1 | 3;
  fastTrack?: boolean;
}

/** What each mechanism costs for an amount in dispute (or a case valuation). */
export function quoteFees(
  mechanism: Mechanism,
  amount: number,
  { arbitrators = 1, fastTrack = false }: FeeOptions = {},
  s: FeeSchedule = DEFAULT_FEE_SCHEDULE,
): FeeQuote {
  const taxOn = (institute: number, neutral: number) => (institute * s.taxPercent + neutral * s.neutralTaxPercent) / 100;
  const share = (value: number, percent: number) => (value * percent) / 100;
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

  const F = slabFee(amount, s.filingSlabs);
  const filing = F + taxOn(F, 0);
  const A = slabFee(amount, s.adminSlabs);
  const each = slabFee(amount, s.arbitratorSlabs);
  const T = each * (fastTrack ? 1 + s.fastTrackPercent / 100 : 1) * arbitrators;
  const arbitrationFee = T + A + taxOn(A, T); // without the filing fee
  const arbitratorLabel = arbitrators === 1 ? "Arbitrator's fee" : `Arbitrators' fee (${arbitrators} arbitrators)`;
  const arbitrationStages = ["Before the evidence stage", "Before final arguments", "Before the final award"];

  // For one neutral on the regular track, whatever the tribunal.
  const mediation = () => {
    const uncapped = share(each + A, s.mediationPercent);
    const scale = uncapped > s.mediationCap ? s.mediationCap / uncapped : 1;
    const neutral = share(each, s.mediationPercent) * scale;
    const admin = share(A, s.mediationPercent) * scale;
    const tax = taxOn(F + admin, neutral);
    const total = F + neutral + admin + tax;
    const [first, second] = s.stages.mediation.map((percent) => share(total - filing, percent));
    return {
      neutral,
      admin,
      tax,
      total,
      payments: [
        { label: "On filing, with the filing fee", amount: filing + first },
        { label: "Before the first joint sitting", amount: second },
      ],
    };
  };

  switch (mechanism) {
    case "arbitration":
      return {
        lines: [
          { label: "Filing fee", amount: F },
          { label: arbitratorLabel, amount: T },
          { label: "Administrative fee", amount: A },
        ],
        tax: taxOn(F + A, T),
        total: filing + arbitrationFee,
        stages: [
          {
            payments: s.stages.arbitration.map((percent, i) => ({
              label: i === 0 ? "On filing, with the filing fee" : arbitrationStages[i - 1],
              amount: share(arbitrationFee, percent) + (i === 0 ? filing : 0),
            })),
          },
        ],
      };

    case "arb-med-arb": {
      const neutral = share(T, s.arbMedArbArbitratorPercent);
      const admin = share(T + A, s.arbMedArbPercent) - neutral;
      const tax = taxOn(F + admin, neutral);
      const total = F + neutral + admin + tax;
      const plan = s.stages.arbMedArb;
      // Stage shares are of the arbitration fee, so they run to 120, not 100.
      const due = (percent: number) => ((total - filing) * percent) / s.arbMedArbPercent;
      const onFiling = filing + due(plan.filing);
      // Without a mediation stage the matter costs a regular arbitration.
      const balance = filing + arbitrationFee - onFiling;
      return {
        lines: [
          { label: "Filing fee", amount: F },
          { label: arbitratorLabel, amount: neutral },
          { label: "Administrative fee", amount: admin },
        ],
        tax,
        total,
        stages: [
          {
            payments: [
              { label: "On filing, with the filing fee", amount: onFiling },
              { label: "Before the mediation stage begins", amount: due(plan.mediation) },
            ],
          },
          { when: "If settled", payments: [{ label: "Before the award on agreed terms is issued", amount: due(plan.settled) }] },
          {
            when: "If not settled",
            payments: plan.notSettled.map((percent, i) => ({ label: ["Before final arguments", "Before the final award"][i], amount: due(percent) })),
          },
          {
            when: "If the mediation stage cannot begin, after the payment on filing",
            payments: plan.noMediation.map((percent, i) => ({
              label: arbitrationStages[i],
              amount: (balance * percent) / sum(plan.noMediation),
            })),
          },
        ],
      };
    }

    case "med-arb": {
      const first = mediation();
      return {
        lines: [
          { label: "Filing fee", amount: F },
          { label: "Mediator's fee", amount: first.neutral },
          { label: "Administrative fee, mediation stage", amount: first.admin },
          { label: `${arbitratorLabel}, if not settled`, amount: T },
          { label: "Administrative fee, arbitration stage, if not settled", amount: A },
        ],
        tax: first.tax + taxOn(A, T),
        total: first.total + arbitrationFee,
        settledTotal: first.total,
        stages: [
          { payments: first.payments },
          {
            when: "If not settled",
            payments: s.stages.arbitration.map((percent, i) => ({
              label: i === 0 ? "When the arbitration is filed" : arbitrationStages[i - 1],
              amount: share(arbitrationFee, percent),
            })),
          },
        ],
      };
    }

    case "mediation":
    case "conciliation": {
      const { neutral, admin, tax, total, payments } = mediation();
      return {
        lines: [
          { label: "Filing fee", amount: F },
          { label: mechanism === "mediation" ? "Mediator's fee" : "Conciliator's fee", amount: neutral },
          { label: "Administrative fee", amount: admin },
        ],
        tax,
        total,
        stages: [{ payments }],
      };
    }

    case "emergency": {
      const up = (value: number) => value * (1 + s.emergencyPercent / 100);
      const total = up(filing + arbitrationFee);
      return {
        lines: [
          { label: "Filing fee", amount: up(F) },
          { label: arbitratorLabel, amount: up(T) },
          { label: "Administrative fee", amount: up(A) },
        ],
        tax: up(taxOn(F + A, T)),
        total,
        stages: [{ payments: [{ label: "On filing, in full", amount: total }] }],
      };
    }

    case "lok-adalat": {
      const fee = slabFee(amount, s.lokAdalatSlabs);
      const admin = share(fee, s.lokAdalatInstitutePercent);
      const tax = taxOn(admin, fee - admin);
      return {
        lines: [
          { label: "Filing fee", amount: 0 },
          { label: "Conciliator's fee", amount: fee - admin },
          { label: "Administrative fee", amount: admin },
        ],
        tax,
        total: fee + tax,
        stages: [{ payments: [{ label: "Before the sitting, in full", amount: fee + tax }] }],
      };
    }
  }
}

// ── Other currencies ──────────────────────────────────────────────────────

export type Currency = "INR" | "USD" | "GBP";
export const CURRENCIES: { id: Currency; symbol: string; locale: string }[] = [
  { id: "INR", symbol: "₹", locale: "en-IN" },
  { id: "USD", symbol: "$", locale: "en-US" },
  { id: "GBP", symbol: "£", locale: "en-GB" },
];

/** A rupee charge in another currency, at the international multiple. */
export function chargeIn(currency: Currency, rupeeAmount: number, s: FeeSchedule = DEFAULT_FEE_SCHEDULE) {
  return currency === "INR" ? rupeeAmount : (rupeeAmount * s.international.multiplier) / s.international.rupeesPerUnit;
}

/**
 * What a mechanism costs, with the amount in dispute and the fee both in
 * `currency`. Dollars and pounds share one rate, so the same claim figure has
 * the same fee figure in either (client, 31 Dec 2026).
 */
export function quoteIn(
  currency: Currency,
  mechanism: Mechanism,
  amount: number,
  options: FeeOptions = {},
  s: FeeSchedule = DEFAULT_FEE_SCHEDULE,
): FeeQuote {
  if (currency === "INR") return quoteFees(mechanism, amount, options, s);
  const quote = quoteFees(mechanism, amount * s.international.rupeesPerUnit, options, s);
  const convert = (value: number) => chargeIn(currency, value, s);
  const lines = (list: Line[]) => list.map((line) => ({ ...line, amount: convert(line.amount) }));
  return {
    lines: lines(quote.lines),
    tax: convert(quote.tax),
    total: convert(quote.total),
    settledTotal: quote.settledTotal === undefined ? undefined : convert(quote.settledTotal),
    stages: quote.stages.map((group) => ({ ...group, payments: lines(group.payments) })),
  };
}

// ── Matters that cannot be calculated in money ────────────────────────────

export interface CaseDetails {
  nature: number; // index in points.nature
  parties: number;
  documents: number;
  witnesses: number;
  experts: number;
  questions: number;
  agreements: number;
  inspection: boolean;
}

export interface CaseValuation {
  lines: { label: string; detail: string; points: number }[];
  points: number;
  valuation: number;
}

export function valueCase(details: CaseDetails, p: PointsTable = DEFAULT_FEE_SCHEDULE.points): CaseValuation {
  const over = (count: number, free: number) => Math.max(0, count - free);
  const nature = p.nature[details.nature] ?? p.nature[0];
  const lines = [
    { label: "Starting valuation", detail: "Every matter", points: p.start },
    { label: "Nature of the dispute", detail: nature.label, points: nature.points },
    { label: "Number of parties", detail: String(details.parties), points: over(details.parties, 2) * p.party },
    {
      label: "Estimated number of documents",
      detail: String(details.documents),
      points: Math.ceil(over(details.documents, p.documentsPer) / p.documentsPer) * p.documents,
    },
    { label: "Ordinary witnesses, all sides", detail: String(details.witnesses), points: details.witnesses * p.witness },
    { label: "Expert witnesses, all sides", detail: String(details.experts), points: details.experts * p.expert },
    { label: "Questions to be decided", detail: String(details.questions), points: over(details.questions, p.freeQuestions) * p.question },
    { label: "Connected agreements", detail: String(details.agreements), points: over(details.agreements, 1) * p.agreement },
    { label: "Site inspection or technical examination", detail: details.inspection ? "Required" : "Not required", points: details.inspection ? p.inspection : 0 },
  ];
  const points = lines.reduce((total, line) => total + line.points, 0);
  return { lines, points, valuation: Math.max(p.minimum, points * p.rupeesPerPoint) };
}

// ── Showing it ────────────────────────────────────────────────────────────

/** "₹10,00,000", "$1,000,000", "£1,000,000" — whole units. */
export function formatMoney(n: number, currency: Currency) {
  const { symbol, locale } = CURRENCIES.find((c) => c.id === currency)!;
  return `${symbol}${new Intl.NumberFormat(locale).format(rupees(n))}`;
}

export const formatInr = (n: number) => formatMoney(n, "INR");

/** "₹3,00,001 to ₹5,00,000" */
export function slabRange(slab: Slab) {
  if (slab.to === Infinity) return `Above ${formatInr(slab.from)}`;
  return slab.from === 0 ? `Up to ${formatInr(slab.to)}` : `${formatInr(slab.from + 1)} to ${formatInr(slab.to)}`;
}

/** "₹24,000 + 10.5% of the amount above ₹3,00,000" */
export function slabFormula(slab: Slab) {
  if (!slab.percent) return formatInr(slab.base);
  return `${formatInr(slab.base)} + ${slab.percent}% of the amount above ${formatInr(slab.from)}${slab.ceiling ? `, up to ${formatInr(slab.ceiling)} in all` : ""}`;
}

/** "₹20,000 rising gradually to ₹30,000" */
export function slabRise(slab: Slab) {
  if (!slab.percent) return formatInr(slab.base);
  return `${formatInr(slab.base)} rising gradually to ${formatInr(slab.base + ((slab.to - slab.from) * slab.percent) / 100)}`;
}
