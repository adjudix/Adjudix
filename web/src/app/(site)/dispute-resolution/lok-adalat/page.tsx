import { editableMetadata, editablePage } from "@/lib/pages/editable";
import Link from "next/link";
import { MechanismPage } from "@/components/patterns/mechanism-page";
import { LinkButton } from "@/components/ui/link-button";
import { applyHref } from "@/lib/apply-forms";
import { LOK_ADALAT_NATURE } from "@/lib/settlement";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Adjudix Lok Adalat",
  description:
    "A confidential, one-day settlement sitting before a separate conciliator, at any stage of a proceeding or on its own, on the joint request of the parties.",
  path: "/dispute-resolution/lok-adalat",
});

function LokAdalatPage() {
  return (
    <MechanismPage
      title="Adjudix Lok Adalat"
      intro="A confidential, one-day settlement sitting before a separate conciliator who has had no earlier part in the dispute. It may be held at any stage of an arbitration, mediation, conciliation, Med-Arb or Arb-Med-Arb, or on its own, on the joint request of the parties."
      howItWorks={[
        {
          title: "Joint request",
          description: "The parties ask for a sitting together, during a proceeding or on its own.",
        },
        {
          title: "Separate conciliator",
          description: "The Secretariat appoints a conciliator who has had no earlier part in the dispute.",
        },
        {
          title: "Confidential proposals",
          description: "Each party gives its settlement proposal to the conciliator alone. Neither side sees the other's.",
        },
        {
          title: "Settlement, or carry on",
          description: "A settlement is recorded in writing. If there is none, the proceeding continues from where it stopped.",
        },
      ]}
      legalBasisTitle="Legal basis — read this carefully"
      legalBasis={LOK_ADALAT_NATURE}
      extra={
        // Highlighted on the client's markup (Oct 2026): set apart as a lit
        // panel rather than another plain text section.
        <section className="px-6 pt-16">
          <div className="mx-auto max-w-4xl rounded-lg bg-hero p-8 ring-1 ring-primary/40 text-text-on-hero shadow-xl md:p-10">
            <span className="rounded-full bg-primary px-3 py-1 font-mono text-[0.7rem] font-semibold tracking-widest uppercase text-primary-foreground">
              Only at Adjudix
            </span>
            <h2 className="mt-5 font-heading text-3xl font-semibold md:text-4xl">One day, in complete confidence</h2>
            <p className="mt-4 max-w-2xl font-body text-text-on-hero-muted md:text-lg">
              Each party submits its confidential settlement proposal to the conciliator, who keeps every
              proposal secret. That secrecy is what makes an out-of-the-box settlement possible — one neither
              side would have put on the table in open proceedings.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <LinkButton href={applyHref("lok-adalat")}>Convene an Adjudix Lok Adalat</LinkButton>
              <Link href="/dispute-resolution/fees#lok-adalat" className="font-body text-sm font-medium underline underline-offset-4">
                Fees and calculator
              </Link>
            </div>
          </div>
        </section>
      }
      faqs={[
        {
          question: "Is this the same as a statutory Lok Adalat?",
          answer:
            "No. A statutory Lok Adalat is organised by the Legal Services Authorities under the Legal Services Authorities Act, 1987. The Adjudix Lok Adalat is a private settlement sitting under the Adjudix Code.",
        },
        {
          question: "Why are the proposals kept secret?",
          answer:
            "So that each side can put forward a realistic offer without weakening its position. Nothing said or submitted at the sitting is relied on in the main proceeding.",
        },
        {
          question: "What happens to our arbitration or mediation if we settle at the sitting?",
          answer:
            "The full fee of that proceeding remains payable, and the award on agreed terms is issued only after all fees have been deposited.",
        },
      ]}
      ctaTitle="Ready to convene an Adjudix Lok Adalat?"
      filingLabel="Convene an Adjudix Lok Adalat"
      filingHref={applyHref("lok-adalat")}
    />
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/lok-adalat", metadata);
export default editablePage("/dispute-resolution/lok-adalat", LokAdalatPage, metadata);
