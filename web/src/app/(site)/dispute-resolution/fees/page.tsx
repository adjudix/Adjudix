import { editableMetadata, editablePage } from "@/lib/pages/editable";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { getFeeSchedule } from "@/lib/content/data";
import { applyHref } from "@/lib/apply-forms";
import { formatInr, slabFormula, slabRange, slabRise, type FeeSchedule, type Mechanism } from "@/lib/fee-schedule";
import { FEE_TAX_NOTE } from "@/lib/fee-tax-note";
import { FeeCalculator } from "./fee-calculator";
import { FeeTabs, type FeeTab } from "./fee-tabs";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Rules & Fees Calculator",
  description:
    "The Adjudix Schedule of Fees, mechanism by mechanism — arbitration, Arb-Med-Arb, Med-Arb, mediation, conciliation, emergency arbitration and Adjudix Lok Adalat — with payment stages and a calculator for each.",
  path: "/dispute-resolution/fees",
});

// The wording on this page is the client's, from the "Text to publish"
// sections of the Final Update Instructions (27 Dec 2026). Keep it as is;
// the rates come from lib/fee-schedule.

function Table({ caption, head, rows, numeric = [] }: { caption: string; head: string[]; rows: ReactNode[][]; numeric?: number[] }) {
  const align = (column: number) => (numeric.includes(column) ? "text-right tabular-nums" : "text-left");
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-canvas">
      <table className="w-full border-collapse font-body text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface">
          <tr>
            {head.map((cell, j) => (
              <th key={cell} scope="col" className={`px-4 py-3 font-medium text-text ${align(j)}`}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "text-text" : "text-text-muted"} ${align(j)}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold text-text">{title}</h3>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </div>
  );
}

const P = ({ children }: { children: ReactNode }) => <p className="text-left font-body text-sm text-text-muted">{children}</p>;
const Strong = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-text">{children}</strong>;

/** A mechanism's text and tables beside its calculator. */
function Panel({
  title,
  schedule,
  mechanism,
  international,
  children,
}: {
  title: string;
  schedule?: FeeSchedule;
  mechanism?: Mechanism;
  international?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={schedule ? "grid gap-10 lg:grid-cols-2" : "max-w-3xl"}>
      <div className="flex min-w-0 flex-col gap-8">
        <h2 className="font-heading text-2xl font-semibold text-text">{title}</h2>
        {children}
      </div>
      {schedule && (
        <div className="min-w-0">
          <h3 className="mb-4 font-heading text-lg font-semibold text-text">Fee calculator</h3>
          <FeeCalculator schedule={schedule} mechanism={mechanism} international={international} />
        </div>
      )}
    </div>
  );
}

const STAGE_HEAD = ["Stage of payment", "Share of arbitration fee", "Running total"];

function stageRows(stages: [label: string, share: number, total: number][]) {
  return stages.map(([label, share, total]) => [label, `${share}%`, `${total}%`]);
}

function tabsFor(s: FeeSchedule): FeeTab[] {
  const { stages } = s;
  const ama = stages.arbMedArb;
  const beforeEnding = ama.filing + ama.mediation;
  let running = 0;
  const arbitrationStages = ["On filing, with the filing fee", "Before the evidence stage", "Before final arguments", "Before the final award"].map(
    (label, i): [string, number, number] => [label, stages.arbitration[i], (running += stages.arbitration[i])],
  );
  const mediationShare = `${s.mediationPercent}% of the arbitration fee for a sole arbitrator, up to ${formatInr(s.mediationCap)}`;
  const [filing, risingFiling, topFiling] = s.filingSlabs;

  const settlementMechanism = (id: "mediation" | "conciliation", title: string): FeeTab => ({
    id,
    label: title,
    content: (
      <Panel title={title} schedule={s} mechanism={id}>
        <Table
          caption={`${title} fees`}
          head={["Item", "Fee"]}
          rows={[
            ["Fee", `${mediationShare}, plus the filing fee and applicable tax`],
            ["Payment", "Half on filing, half before the first joint sitting"],
            ["Other party does not take part", "If no joint sitting is held, the second half is not payable"],
          ]}
        />
        <P>The fee is the same whether or not a settlement is reached.</P>
      </Panel>
    ),
  });

  return [
    {
      id: "arbitration",
      label: "Arbitration",
      content: (
        <Panel title="Arbitration" schedule={s} mechanism="arbitration">
          <Block title="Payment stages">
            <Table caption="Arbitration payment stages" head={STAGE_HEAD} rows={stageRows(arbitrationStages)} numeric={[1, 2]} />
            <P>
              If the parties later agree to mediate within the arbitration, the matter is converted to Arb-Med-Arb. An additional{" "}
              {s.arbMedArbPercent - 100}% of the arbitration fee is payable before the mediation begins.
            </P>
          </Block>
          <Block title="Arbitrator's fee, for each arbitrator">
            <Table caption="Arbitrator's fee" head={["Amount in dispute", "Fee"]} rows={s.arbitratorSlabs.map((slab) => [slabRange(slab), slabFormula(slab)])} />
            <P>The fee is the same for each arbitrator, whether sitting alone or with others. Fast track adds {s.fastTrackPercent}% to the arbitrator&apos;s fee.</P>
          </Block>
          <Block title="Administrative fee, for the matter">
            <Table caption="Administrative fee" head={["Amount in dispute", "Fee"]} rows={s.adminSlabs.map((slab) => [slabRange(slab), slabFormula(slab)])} />
          </Block>
          <Block title="Filing fee">
            <P>
              {formatInr(filing.base)} up to {formatInr(filing.to)}; {slabFormula(risingFiling)}, up to {formatInr(risingFiling.to)};{" "}
              {formatInr(topFiling.base)} above that. The filing fee is charged only once in a matter.
            </P>
            <P>On this page, “arbitration fee” means the arbitrator&apos;s fee plus the administrative fee.</P>
          </Block>
          <Block title="Other registration charges">
            <Table
              caption="Other registration charges"
              head={["Item", "Claims of ₹5,00,000 and above", "Claims below ₹5,00,000"]}
              rows={s.registration.regular.map((row, i) => [row.item, formatInr(row.fee), formatInr(s.registration.smallCause[i]?.fee ?? row.fee)])}
            />
          </Block>
          <Block title="Additional fees">
            <Table
              caption="Additional fees"
              head={["Item", "Claims below ₹5,00,000", ...s.bandedFees.bands]}
              rows={s.bandedFees.rows.map((row) => [row.item, formatInr(row.smallCause), ...row.fees.map(formatInr)])}
            />
          </Block>
        </Panel>
      ),
    },
    {
      id: "arb-med-arb",
      label: "Arb-Med-Arb",
      badge: "Most recommended",
      content: (
        <Panel title="Arb-Med-Arb" schedule={s} mechanism="arb-med-arb">
          <P>
            The arbitration begins, pauses for mediation, and resumes only if the mediation does not succeed. The same Neutral Tribunal
            conducts every stage, unless both parties agree in writing to change it. The total fee is {s.arbMedArbPercent}% of the arbitration fee.
          </P>
          <Block title="Payment stages">
            <Table
              caption="Arb-Med-Arb payment stages"
              head={STAGE_HEAD}
              rows={stageRows([
                ["On filing, with the filing fee", ama.filing, ama.filing],
                ["Before the mediation stage begins", ama.mediation, beforeEnding],
                ["If settled: before the award on agreed terms is issued", ama.settled, beforeEnding + ama.settled],
                ["If not settled: before final arguments", ama.notSettled[0], beforeEnding + ama.notSettled[0]],
                ["If not settled: before the final award", ama.notSettled[1], beforeEnding + ama.notSettled[0] + ama.notSettled[1]],
              ])}
              numeric={[1, 2]}
            />
          </Block>
          <P>Of the total, the arbitrator&apos;s fee is {s.arbMedArbArbitratorPercent}% of the regular arbitrator&apos;s fee. The rest is the administrative fee.</P>
          <P>
            <Strong>The award on agreed terms is issued only after the entire balance has been deposited with the Institute.</Strong> If the
            proceedings are withdrawn after the mediation stage begins and before final arguments, without such an award, no further
            instalment becomes payable.
          </P>
          <P>
            If the mediation stage cannot begin, for example because the other party does not take part, the total falls to 100%:{" "}
            {ama.filing}% on filing, then {ama.noMediation[0]}% each before evidence, final arguments and the final award.
          </P>
          <P>
            If the tribunal cannot continue for any reason, the Institute appoints another arbitrator without additional tribunal or
            administrative fees.
          </P>
        </Panel>
      ),
    },
    {
      id: "med-arb",
      label: "Med-Arb",
      content: (
        <Panel title="Med-Arb" schedule={s} mechanism="med-arb">
          <P>
            Mediation is attempted first. If it does not succeed, the matter goes to arbitration before a different person.{" "}
            <Strong>The mediator and the arbitrator are always different persons,</Strong> so each stage is charged separately.
          </P>
          <Table
            caption="Med-Arb fees"
            head={["Item", "Fee"]}
            rows={[
              ["Mediation stage", `${mediationShare}: half on filing, half before the first joint sitting`],
              ["Settled in mediation", "No further fee"],
              ["Not settled", "The full arbitration fee (100%) in addition, in the four arbitration instalments"],
            ]}
          />
        </Panel>
      ),
    },
    settlementMechanism("mediation", "Mediation"),
    settlementMechanism("conciliation", "Conciliation"),
    {
      id: "emergency",
      label: "Emergency Arbitration",
      content: (
        <Panel title="Emergency Arbitration" schedule={s} mechanism="emergency">
          <P>
            The full regular fee for the same claim plus {s.emergencyPercent}%, payable on filing. If the same claim proceeds to regular
            arbitration before the Institute, the regular fee already paid is adjusted and the filing fee is not charged again. The{" "}
            {s.emergencyPercent}% addition is not adjusted.
          </P>
        </Panel>
      ),
    },
    {
      id: "lok-adalat",
      label: "Adjudix Lok Adalat",
      content: (
        <Panel title="Adjudix Lok Adalat" schedule={s} mechanism="lok-adalat">
          <P>
            A confidential, one-day settlement sitting before a separate conciliator who has had no earlier part in the dispute. It may be
            held at any stage of an arbitration, mediation, conciliation, Med-Arb or Arb-Med-Arb, or on its own, on the joint request of
            the parties.
          </P>
          <Table
            caption="Adjudix Lok Adalat fees"
            head={["Amount in dispute", "Fee for the sitting"]}
            rows={s.lokAdalatSlabs.map((slab) => [slabRange(slab), slabRise(slab)])}
          />
          <P>
            This fee is payable in addition to the fee of any proceeding already under way. If the dispute is settled at the sitting, the
            full fee of that proceeding remains payable, and the award on agreed terms is issued only after all fees have been deposited.
            If it is not settled, the proceeding continues from where it stopped.
          </P>
          <P>
            The Adjudix Lok Adalat is a private settlement sitting. It is not a Lok Adalat organised under the Legal Services Authorities
            Act, 1987, for which no court fee is charged.
          </P>
        </Panel>
      ),
    },
    {
      id: "international",
      label: "International",
      content: (
        <Panel title="International" schedule={s} international>
          <P>
            Fees for international disputes are quoted in USD or GBP and confirmed in writing at registration. The International schedule
            will be published separately.
          </P>
          <P>
            Until then, the calculator gives an indicative fee for each mechanism. The figures are the same in USD and GBP. You can also
            choose either currency in the calculator of any other tab.
          </P>
          <P>
            <Link href={applyHref("enquiry")} className="font-medium text-primary-ink hover:underline">
              Ask the Secretariat for a quote
            </Link>
          </P>
        </Panel>
      ),
    },
    {
      id: "other-services",
      label: "Other Services",
      content: (
        <Panel title="Other Services">
          <Table
            caption="Fees for other services"
            head={["Service", "Fee"]}
            rows={[
              ["Negotiation directly between the parties", "No Institute fee"],
              [
                "Implementation of awards and settlements",
                "A separate service. The Secretariat quotes a fee after studying the dispute, the place and the manner of implementation",
              ],
              ["Contract and clause drafting", "A separate service, quoted according to scope. The published model clauses are free"],
              ["Corporate ADR", "By arrangement"],
            ]}
          />
        </Panel>
      ),
    },
  ];
}

const NOT_REFUNDABLE = [
  ["Arbitration", "First 25%", "The case is registered"],
  ["", "Second 25%", "The evidence stage begins"],
  ["", "Third 25%", "Final arguments begin"],
  ["", "Fourth 25%", "Final arguments are concluded"],
  ["Arb-Med-Arb", "40% on filing", "The case is registered"],
  ["", "20% before mediation", "The first mediation sitting is held"],
  ["", "60% on settlement", "The award on agreed terms is issued"],
  ["", "30% before final arguments", "Final arguments begin"],
  ["", "30% before the final award", "Final arguments are concluded"],
  ["Mediation, conciliation, mediation stage of Med-Arb", "First half", "The case is registered"],
  ["", "Second half", "The first joint sitting is held"],
  ["Emergency Arbitration", "Full fee", "The application is registered"],
  ["Adjudix Lok Adalat", "Full fee", "The sitting begins"],
];

function pointRows({ points: p }: FeeSchedule) {
  return [
    ["Starting valuation", "Every matter", p.start],
    ...p.nature.map((nature, i) => [i === 0 ? "Nature of the dispute" : "", nature.label, nature.points]),
    ["Number of parties", "Each party after the first two", p.party],
    ["Estimated number of documents", `Every ${p.documentsPer}, or part of ${p.documentsPer}, after the first ${p.documentsPer}`, p.documents],
    ["Ordinary witnesses, all sides", "Each witness", p.witness],
    ["Expert witnesses, all sides", "Each expert", p.expert],
    ["Questions to be decided", p.freeQuestions === 3 ? "Each question after the first three" : `Each question after the first ${p.freeQuestions}`, p.question],
    ["Connected agreements", "Each agreement after the first", p.agreement],
    ["Site inspection or technical examination", "If required", p.inspection],
  ];
}

async function FeesPage() {
  const schedule = await getFeeSchedule();
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="Rules & Governance"
        title="Rules & Fees Calculator"
        breadcrumbs={[{ label: "Dispute Resolution", href: "/dispute-resolution" }, { label: "Fees Calculator" }]}
        intro="Choose a mechanism to see its fees, its payment stages, and a calculator for your own dispute."
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <FeeTabs tabs={tabsFor(schedule)} />
      </section>

      <section className="bg-surface px-6 py-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-12">
          <Block title="Who pays, at first and finally">
            <ol className="flex list-decimal flex-col gap-3 pl-5 text-left font-body text-sm text-text-muted">
              <li>
                <Strong>Initial payment.</Strong> The party who initiates the proceedings deposits all fees and charges as they fall due. The
                other party is not required to pay any part of them in order to take part. A party who makes a counter-claim deposits the fee
                on it. This does not decide who will finally bear the cost.
              </li>
              <li>
                <Strong>Final decision.</Strong> In arbitration, the tribunal decides in its award who will finally bear the cost, and in what
                share. It may direct that the loser pays, both parties pay equally, the winner or the claimant pays, or the cost is shared in
                proportion. Where the other party is directed to bear a share, it pays that amount to the party who deposited it.
              </li>
              <li>
                <Strong>Settlement.</Strong> Where the dispute is settled, the parties decide this between themselves and record it in the
                settlement agreement or the award on agreed terms.
              </li>
            </ol>
          </Block>

          <Block title="What is not included in the fee">
            <P>
              The following are payable in addition to the fees on this page. They are deposited before the sitting concerned by the party who
              initiated the proceedings, and may be allocated finally in the award or settlement.
            </P>
            <Table
              caption="Charges not included in the fee"
              head={["Item", "Amount"]}
              rows={[
                [
                  "Online sitting, or sitting in the neutral's own city",
                  `${formatInr(schedule.sittingCharge)} for each arbitrator, mediator or conciliator, for each sitting`,
                ],
                [
                  "Sitting in another city, State or country",
                  "Actual cost of travel from door to door, including air fare, and of stay and food, together with the daily allowance below",
                ],
                [
                  "Daily allowance for such sittings, for each neutral",
                  "₹3,000 a day where the amount in dispute is up to ₹25,00,000; ₹5,000 a day above that and up to ₹1,00,00,000; ₹10,000 a day above ₹1,00,00,000",
                ],
                ["Conference hall or other venue", "Actual hire charges, where the parties agree to use one"],
                ["Expert witnesses, commissions and inspections", "Actual cost, borne by the party who calls the expert or as the tribunal directs"],
                [
                  "Stamp duty and registration",
                  "Borne by the parties as the award or settlement states. If it is silent, the parties decide between themselves",
                ],
              ]}
            />
          </Block>

          <div id="refunds" className="scroll-mt-24 md:scroll-mt-56">
            <Block title="Settlement, withdrawal or termination">
              <P>
                Fees are paid in stages. Once a stage has begun, the fee for that stage is not refundable, even if the proceedings are settled,
                withdrawn or terminated during it. Instalments for stages that have not begun do not become payable.
              </P>
              <P>
                If a party has paid in advance for a stage that never begins, the fee for that stage is refunded, with any tax collected on it
                in accordance with law. Tax on a fee that is not refundable is also not refunded. The filing fee is not refundable once the case
                is registered.
              </P>
              <Table caption="When each payment stops being refundable" head={["Mechanism", "Payment", "Not refundable once"]} rows={NOT_REFUNDABLE} />
              <P>
                <Strong>Example.</Strong> A claimant has paid the first and second arbitration instalments but withdraws before the evidence
                stage begins. The first is retained, the second is refunded, and the third and fourth do not become payable.
              </P>
            </Block>
          </div>

          <Block title="Change in the claim, and existing matters">
            <P>If a claim or counter-claim is increased, the additional fee is payable before the increased claim is considered.</P>
            <P>
              These rules apply to matters filed on or after the date of publication. Earlier matters continue under the Schedule of Fees in
              force when they were filed.
            </P>
            <P>
              <Link href="/odr/update" className="font-medium text-primary-ink hover:underline">
                Recalculate the fee of a matter already filed
              </Link>
            </P>
          </Block>

          <Block title="Fees and litigation">
            <P>
              Civil suits typically attract court fees on the value of the claim, besides the costs of litigation, which may continue for years.
              Adjudix offers a published fee, known before you file and often lower than the overall cost of litigation, with a defined
              procedure.
            </P>
          </Block>

          <div id="case-valuation" className="scroll-mt-24 md:scroll-mt-56">
            <Block title="Matters that cannot be calculated in money">
              <P>
                Some disputes do not claim a specific sum, such as a dispute about a position, membership or the performance of a contract. For
                these, the calculator works out a <Strong>case valuation</Strong> from the details entered by the party.
              </P>
              <P>
                If a salary, rent or price is attached to the dispute, that figure is used instead: twelve months of salary or rent plus any
                arrears, or the current market value of property. If the matter also includes a money claim, the higher value is used.
              </P>
              <Table caption="Points for a case valuation" head={["Detail", "How it is counted", "Points"]} rows={pointRows(schedule)} numeric={[2]} />
              <P>
                Case valuation = total points × {formatInr(schedule.points.rupeesPerPoint)}. The lowest valuation is{" "}
                {formatInr(schedule.points.minimum)}. There is no upper limit.
              </P>
              <P>
                <Strong>Please note.</Strong> This fee is based on the details entered at the time of calculation. If those details remain the
                same, the fee remains the same. If the number of parties, documents, witnesses, experts or other details later increases, the
                valuation is recalculated and the additional fee is payable before the next stage.
              </P>
              <P>
                A party who cannot complete the calculator may write to{" "}
                <a
                  href="mailto:secretariat@adjudixADR.com?subject=Fee%20Calculation%20Request"
                  className="font-medium text-primary-ink hover:underline"
                >
                  secretariat@adjudixADR.com
                </a>{" "}
                with the subject “Fee Calculation Request”.
              </P>
            </Block>
          </div>

          {FEE_TAX_NOTE.published && (
            <Block title="Tax">
              <P>{FEE_TAX_NOTE.text}</P>
            </Block>
          )}
        </div>
      </section>

      <CtaBand
        title="Ready to file?"
        description="Start your case through the ODR Platform, with a confirmed fee before you submit."
        primary={{ label: "File a Dispute", href: "/odr/file" }}
        secondary={{ label: "Adjudix Code of ADR Procedure", href: "/dispute-resolution/rules/code-of-procedure" }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/fees", metadata);
export default editablePage("/dispute-resolution/fees", FeesPage, metadata);
