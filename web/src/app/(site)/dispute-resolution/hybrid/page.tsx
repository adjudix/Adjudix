import { editableMetadata, editablePage } from "@/lib/pages/editable";
import Link from "next/link";
import { MechanismPage } from "@/components/patterns/mechanism-page";
import { pageMetadata } from "@/lib/seo";
import { SETTLEMENT_EFFECT } from "@/lib/settlement";

const metadata = pageMetadata({
  title: "Hybrid ADR Mechanisms (Arb-Med-Arb & Med-Arb)",
  description:
    "Hybrid Arb-Med-Arb — our most recommended procedure — and Hybrid Med-Arb: a genuine chance to settle, with a final, binding award assured if the parties cannot.",
  path: "/dispute-resolution/hybrid",
});

// The two hybrid procedures of the Adjudix Code, as amended (client, 7 Dec
// 2026): Arb-Med-Arb keeps one Neutral Tribunal throughout; Med-Arb always
// moves to a different neutral for the arbitration.
const PROCEDURES = [
  {
    name: "Hybrid Arb-Med-Arb",
    badge: "Most recommended",
    neutral: "The same Neutral Tribunal mediates and, if needed, arbitrates, unless both parties agree in writing to change it.",
    steps: [
      "Arbitration is commenced and a Neutral Tribunal is appointed from our panel.",
      "The arbitration is stayed while the Neutral Tribunal mediates for 30 days, which the parties may extend in writing by up to 30 more.",
      "A settlement is recorded as an arbitral award on agreed terms.",
      "If the dispute is not settled, the same Neutral Tribunal resumes the arbitration and renders a final, binding award.",
    ],
    code: "Chapter XI-A",
    clause: "hybrid-arb-med-arb",
  },
  {
    name: "Hybrid Med-Arb",
    neutral: "A mediator first; a different person as arbitrator, always.",
    steps: [
      "A mediator appointed from our panel mediates for 30 days, which the parties may extend in writing by up to 30 more.",
      "A signed settlement binds the parties.",
      "If the dispute is not settled, a different neutral — never the mediator — arbitrates and renders a final, binding award.",
    ],
    code: "Chapter XI",
    clause: "hybrid-med-arb",
  },
];

function HybridPage() {
  return (
    <MechanismPage
      title="Hybrid ADR Mechanisms (Arb-Med-Arb & Med-Arb)"
      intro="A genuine chance to settle on your own terms, without losing the certainty of a final, binding outcome. Adjudix offers two hybrid procedures — Hybrid Arb-Med-Arb, our most recommended, and Hybrid Med-Arb — each part of our Integrated Dispute-Resolution Ecosystem."
      howItWorks={[
        {
          title: "Arbitration commenced",
          description: "The Arb-Med-Arb proceedings begin as an arbitration, and a Neutral Tribunal is appointed from our panel.",
        },
        {
          title: "Mediation stage",
          description: "The arbitration is stayed while the Neutral Tribunal mediates — 30 days, which the parties may extend in writing by up to 30 more.",
        },
        {
          title: "Settlement as an award",
          description: "A settlement is recorded as an arbitral award on agreed terms, once all fees have been deposited.",
        },
        {
          title: "Arbitration resumes",
          description: "Whatever is not settled goes back to the same Neutral Tribunal for a final, binding award.",
        },
      ]}
      legalBasis={`Arb-Med-Arb runs as arbitral proceedings throughout, under the Arbitration and Conciliation Act, 1996: the mediation stage takes place within the arbitration under Section 30, and a settlement is recorded as an award on agreed terms. ${SETTLEMENT_EFFECT} In Med-Arb, the mediation phase is followed by an arbitration under the same Act before a different neutral. Urgent interim relief is available in both, under Section 17 of the Act. Both are governed by the Adjudix Code of ADR Procedure, 2026 (Chapters XI and XI-A).`}
      extra={
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-heading text-2xl font-semibold text-text">Our two hybrid procedures</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {PROCEDURES.map((procedure) => (
              <article key={procedure.name} className="flex flex-col rounded-lg border border-border bg-surface p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-xl font-semibold text-text">{procedure.name}</h3>
                  {procedure.badge && (
                    <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-body text-xs font-semibold text-primary-ink">
                      {procedure.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-body text-sm font-medium text-text">{procedure.neutral}</p>
                <ol className="mt-4 flex flex-1 list-decimal flex-col gap-2 pl-5 text-left font-body text-sm text-text-muted">
                  {procedure.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="mt-5 font-body text-sm">
                  <Link href={`/dispute-resolution/model-clauses#${procedure.clause}`} className="font-medium text-primary-ink hover:underline">
                    Model clause
                  </Link>
                  <span className="text-text-muted"> · Adjudix Code, {procedure.code}</span>
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-left font-body text-sm text-text-muted">
            Need another kind of hybrid procedure — a negotiation step before mediation, or a
            multi-tier escalation clause? Our{" "}
            <Link href="/dispute-resolution/clause-drafting" className="font-medium text-primary-ink hover:underline">
              Contract &amp; Clause Drafting
            </Link>{" "}
            team builds it into your agreement under the Adjudix Code.
          </p>
        </section>
      }
      faqs={[
        {
          question: "Why use a hybrid process instead of just arbitration?",
          answer: "It gives the parties a genuine opportunity to reach their own settlement first, while guaranteeing a binding outcome if they can't. Many commercial parties prefer to try mediation before committing to a fully adversarial process.",
        },
        {
          question: "What is the difference between Arb-Med-Arb and Med-Arb?",
          answer: "In Arb-Med-Arb, the same Neutral Tribunal mediates and then, if needed, arbitrates, unless both parties agree in writing to change it — and the proceedings are an arbitration from the start, so a settlement becomes an arbitral award on agreed terms. In Med-Arb, the mediator never arbitrates: if mediation fails, the Institute appoints a different neutral as arbitrator.",
        },
        {
          question: "Which do you recommend?",
          answer: "Hybrid Arb-Med-Arb is our most recommended model clause and procedure. The neutral who helped the parties toward a settlement can carry the matter through to a final award, without starting again before someone new.",
        },
        {
          question: "Can the mediator in a Med-Arb become the arbitrator?",
          answer: "No. In Med-Arb the mediator and the arbitrator are always different persons, even if the clause is silent. Parties who want one Neutral Tribunal to conduct both stages can agree in writing to proceed as Arb-Med-Arb.",
        },
        {
          question: "Can we get urgent interim relief?",
          answer: "Yes. Before the tribunal is constituted, an Emergency Arbitrator can be appointed from our panel. In Arb-Med-Arb, the Neutral Tribunal may also defer the mediation stage to hear an urgent application; in Med-Arb, the Emergency Arbitrator is never the mediator.",
        },
      ]}
    />
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/hybrid", metadata);
export default editablePage("/dispute-resolution/hybrid", HybridPage, metadata);
