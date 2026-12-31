import { describe, expect, it } from "vitest";
import {
  DEFAULT_FEE_SCHEDULE as S,
  MECHANISMS,
  quoteFees,
  quoteIn,
  rupees,
  slabFee,
  slabFormula,
  slabRange,
  slabRise,
  valueCase,
  type FeeQuote,
} from "@/lib/fee-schedule";

const LAKH = 100_000;
const CRORE = 100 * LAKH;
const total = (...args: Parameters<typeof quoteFees>) => rupees(quoteFees(...args).total);
const add = (quote: FeeQuote, ...groups: number[]) =>
  groups.flatMap((g) => quote.stages[g].payments).reduce((sum, p) => sum + p.amount, 0);

// "Test figures" in the client's Final Update Instructions, 27 Dec 2026:
// amount, arbitration, share of claim, mediation, Arb-Med-Arb, Med-Arb not settled, Lok Adalat.
const FIGURES: [number, number, number, number, number, number, number][] = [
  [3 * LAKH, 38_750, 12.9, 17_270, 46_342, 53_070, 20_720],
  [4 * LAKH, 53_675, 13.4, 24_125, 64_146, 73_375, 20_720],
  [5 * LAKH, 68_600, 13.7, 30_980, 81_950, 93_680, 20_720],
  [10 * LAKH, 93_475, 9.3, 40_930, 112_115, 128_505, 20_720],
  [25 * LAKH, 165_600, 6.6, 69_780, 199_565, 229_480, 24_605],
  [50 * LAKH, 262_725, 5.3, 108_630, 317_465, 365_455, 31_080],
  [CRORE, 456_975, 4.6, 186_330, 553_265, 637_405, 41_440],
  [2 * CRORE, 580_575, 2.9, 235_770, 703_385, 810_445, 44_030],
  [10 * CRORE, 1_569_375, 1.6, 522_324, 1_904_345, 2_085_799, 77_700],
];

describe("the client's test figures", () => {
  it.each(FIGURES)("match at %i", (amount, arbitration, percent, mediation, arbMedArb, medArb, lokAdalat) => {
    expect(total("arbitration", amount)).toBe(arbitration);
    expect(((quoteFees("arbitration", amount).total / amount) * 100).toFixed(1)).toBe(percent.toFixed(1));
    expect(total("mediation", amount)).toBe(mediation);
    expect(total("conciliation", amount)).toBe(mediation);
    expect(total("arb-med-arb", amount)).toBe(arbMedArb);
    expect(total("med-arb", amount)).toBe(medArb);
    expect(rupees(quoteFees("med-arb", amount).settledTotal!)).toBe(mediation);
    expect(total("lok-adalat", amount)).toBe(lokAdalat);
    expect(quoteFees("emergency", amount).total).toBeCloseTo(quoteFees("arbitration", amount).total * 1.15, 6);
  });

  it("match for the Arb-Med-Arb stages at 10,00,000", () => {
    const amounts = quoteFees("arb-med-arb", 10 * LAKH).stages.map((g) => g.payments.map((p) => rupees(p.amount)));
    expect(amounts.slice(0, 3)).toEqual([[41_305, 17_703], [53_108], [26_554, 26_554]]);
  });

  it("match for matters that cannot be calculated in money", () => {
    const cases = [
      [{ nature: 0, parties: 2, documents: 25, witnesses: 1, experts: 0, questions: 3, agreements: 1 }, 14, 350_000, 46_213],
      [{ nature: 3, parties: 4, documents: 120, witnesses: 3, experts: 1, questions: 5, agreements: 2 }, 66, 1_650_000, 125_813],
      [{ nature: 4, parties: 8, documents: 500, witnesses: 8, experts: 2, questions: 6, agreements: 3 }, 278, 6_950_000, 338_483],
    ] as const;
    for (const [details, points, valuation, fee] of cases) {
      const result = valueCase({ ...details, inspection: false });
      expect(result.points).toBe(points);
      expect(result.valuation).toBe(valuation);
      expect(total("arbitration", result.valuation)).toBe(fee);
    }
    expect(valueCase({ nature: 0, parties: 2, documents: 0, witnesses: 0, experts: 0, questions: 1, agreements: 0, inspection: false }).valuation).toBe(300_000);
  });
});

const OPTIONS = [
  { arbitrators: 1, fastTrack: false },
  { arbitrators: 1, fastTrack: true },
  { arbitrators: 3, fastTrack: false },
  { arbitrators: 3, fastTrack: true },
] as const;

describe("every mechanism", () => {
  it("never raises a fee by more than a rupee for one rupee more", () => {
    const edges = new Set([S.arbitratorSlabs, S.adminSlabs, S.filingSlabs, S.lokAdalatSlabs].flat().flatMap((s) => [s.from, s.to]));
    // Where the mediation cap and the two ceilings start to bite, and between edges.
    for (let amount = LAKH; amount < 50 * CRORE; amount = Math.round(amount * 1.07)) edges.add(amount);
    for (const edge of edges) {
      if (!Number.isFinite(edge) || edge < 1) continue;
      for (const { id } of MECHANISMS) {
        for (const options of OPTIONS) {
          for (const amount of [edge - 1, edge]) {
            const step = quoteFees(id, amount + 1, options).total - quoteFees(id, amount, options).total;
            // Past the mediation cap the tax shifts by a fraction of a paisa.
            expect(step).toBeGreaterThan(-0.01);
            expect(step).toBeLessThanOrEqual(1);
          }
        }
      }
    }
  });

  it("has lines and stage payments that add up to the total", () => {
    for (const amount of [1, 3 * LAKH, 777_777, 10 * LAKH, 12_345_678, 10 * CRORE, 60 * CRORE]) {
      for (const options of OPTIONS) {
        for (const { id } of MECHANISMS) {
          const quote = quoteFees(id, amount, options);
          expect(quote.lines.reduce((sum, l) => sum + l.amount, quote.tax)).toBeCloseTo(quote.total, 4);
        }
        for (const id of ["arbitration", "mediation", "conciliation", "emergency", "lok-adalat"] as const) {
          const quote = quoteFees(id, amount, options);
          expect(add(quote, 0)).toBeCloseTo(quote.total, 4);
        }
        const hybrid = quoteFees("arb-med-arb", amount, options);
        expect(add(hybrid, 0, 1)).toBeCloseTo(hybrid.total, 4);
        expect(add(hybrid, 0, 2)).toBeCloseTo(hybrid.total, 4);
        // No mediation stage: the payment on filing, then three, make a regular arbitration.
        expect(hybrid.stages[0].payments[0].amount + add(hybrid, 3)).toBeCloseTo(quoteFees("arbitration", amount, options).total, 4);
        const medArb = quoteFees("med-arb", amount, options);
        expect(add(medArb, 0)).toBeCloseTo(medArb.settledTotal!, 4);
        expect(add(medArb, 0, 1)).toBeCloseTo(medArb.total, 4);
      }
    }
  });

  it("caps the mediation fee, before filing and tax", () => {
    const [, neutral, admin] = quoteFees("mediation", 50 * CRORE).lines;
    expect(neutral.amount + admin.amount).toBeCloseTo(500_000, 6);
  });

  it("adds fast track to the arbitrator's fee only, and nothing for sitting alone", () => {
    const [, sole, admin] = quoteFees("arbitration", 10 * LAKH).lines;
    const [, fast, fastAdmin] = quoteFees("arbitration", 10 * LAKH, { fastTrack: true }).lines;
    const [, three] = quoteFees("arbitration", 10 * LAKH, { arbitrators: 3 }).lines;
    expect(fast.amount).toBeCloseTo(sole.amount * 1.15, 6);
    expect(fastAdmin.amount).toBe(admin.amount);
    expect(three.amount).toBe(sole.amount * 3);
  });
});

describe("the published tables", () => {
  it("read as the client wrote them", () => {
    expect(S.arbitratorSlabs.map((s) => `${slabRange(s)}: ${slabFormula(s)}`)).toContain(
      "₹3,00,001 to ₹5,00,000: ₹24,000 + 10.5% of the amount above ₹3,00,000",
    );
    expect(slabFormula(S.adminSlabs[6])).toBe("₹4,63,750 + 0.075% of the amount above ₹25,00,00,000, up to ₹10,00,000 in all");
    expect(S.lokAdalatSlabs.map(slabRise)).toEqual([
      "₹20,000",
      "₹20,000 rising gradually to ₹30,000",
      "₹30,000 rising gradually to ₹40,000",
      "₹40,000 rising gradually to ₹50,000",
      "₹50,000 rising gradually to ₹75,000",
      "₹75,000 rising gradually to ₹1,00,000",
      "₹1,00,000",
    ]);
  });

  it("start each slab where the last one ended", () => {
    for (const slabs of [S.arbitratorSlabs, S.adminSlabs, S.filingSlabs, S.lokAdalatSlabs]) {
      slabs.slice(1).forEach((slab, i) => expect(slabFee(slabs[i].to, slabs)).toBeCloseTo(slab.base, 6));
    }
  });
});

describe("fees in dollars and pounds", () => {
  it("are the same figures in both, for every mechanism and option", () => {
    for (const { id } of MECHANISMS) {
      for (const options of OPTIONS) {
        for (const amount of [1, 5_000, 50_000, 1_000_000, 40_000_000]) {
          expect(quoteIn("GBP", id, amount, options)).toEqual(quoteIn("USD", id, amount, options));
        }
      }
    }
  });

  it("are the Indian fee for the same matter, times the multiple", () => {
    const { rupeesPerUnit, multiplier } = S.international;
    const inr = quoteFees("arb-med-arb", 50_000 * rupeesPerUnit);
    const usd = quoteIn("USD", "arb-med-arb", 50_000);
    expect(usd.total * rupeesPerUnit).toBeCloseTo(inr.total * multiplier, 4);
    expect(usd.lines.reduce((sum, l) => sum + l.amount, usd.tax)).toBeCloseTo(usd.total, 6);
    expect(add(usd, 0, 1)).toBeCloseTo(usd.total, 6);
    expect(add(usd, 0, 2)).toBeCloseTo(usd.total, 6);
    expect(quoteIn("INR", "arbitration", 10 * LAKH)).toEqual(quoteFees("arbitration", 10 * LAKH));
  });

  it("do not jump when the claim grows by one", () => {
    for (const slab of [...S.arbitratorSlabs, ...S.adminSlabs, ...S.filingSlabs, ...S.lokAdalatSlabs]) {
      const edge = Math.floor(slab.from / S.international.rupeesPerUnit);
      for (const { id } of MECHANISMS) {
        for (const options of OPTIONS) {
          expect(quoteIn("USD", id, edge + 1, options).total - quoteIn("USD", id, edge, options).total).toBeLessThanOrEqual(1);
        }
      }
    }
  });
});
