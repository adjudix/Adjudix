import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { MechanismPage } from "@/components/patterns/mechanism-page";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Domestic Dispute Resolution",
  description:
    "For disputes between parties within India — commercial, contractual, employment, or civil — resolved under Indian law through whichever mechanism fits the…",
  path: "/dispute-resolution/domestic",
});

function DomesticDisputeResolutionPage() {
  return (
    <MechanismPage
      title="Domestic Dispute Resolution"
      intro="For disputes between parties within India — commercial, contractual, employment, or civil — resolved under Indian law through whichever mechanism fits the case: arbitration, mediation, conciliation, the Adjudix Lok Adalat, emergency arbitration, hybrid Arb-Med-Arb or Med-Arb, or corporate ADR."
      howItWorks={[
        {
          title: "Intake & mechanism fit",
          description: "Adjudix reviews the dispute and the parties' clause (if any) to route it to the right process.",
        },
        {
          title: "Panel assignment",
          description: "A neutral is appointed from our Professional Panel, matched to the practice area of the dispute.",
        },
        {
          title: "Proceedings",
          description: "Hearings or sessions run under the Adjudix Code of ADR Procedure's domestic timelines, in person or online.",
        },
        {
          title: "Binding outcome",
          description: "The matter ends in an arbitral award, or in a settlement recorded in writing.",
        },
      ]}
      legalBasis="Domestic matters are administered under the Arbitration and Conciliation Act, 1996 and the Mediation Act, 2023, alongside the Adjudix Code of ADR Procedure, 2026."
      faqs={[
        {
          question: "Which mechanism should I choose for a domestic dispute?",
          answer: "It depends on the relationship and the outcome you need: arbitration for a binding award, mediation or conciliation to preserve a relationship, the Adjudix Lok Adalat for a one-day settlement sitting, emergency arbitration for urgent interim relief, hybrid Arb-Med-Arb or Med-Arb to try settlement before a binding award, or corporate ADR for an ongoing business relationship. Each has its own page under Dispute Resolution.",
        },
        {
          question: "Do both parties need to be based in India?",
          answer: "A dispute is treated as domestic when it doesn't involve a foreign party or cross-border enforcement question. If either applies, see International Dispute Resolution instead.",
        },
        {
          question: "Can domestic proceedings be conducted online?",
          answer: "Yes — Adjudix's ODR Platform supports fully online domestic proceedings, or a hybrid of online and in-person sessions where the parties prefer it.",
        },
      ]}
    />
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/domestic", metadata);
export default editablePage("/dispute-resolution/domestic", DomesticDisputeResolutionPage, metadata);
