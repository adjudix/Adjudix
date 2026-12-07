import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { NumberedList } from "@/components/ui/numbered-list";
import Link from "next/link";
import { applyHref } from "@/lib/apply-forms";
import { agreementHref, SAMPLE_AGREEMENTS } from "@/lib/sample-agreements";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Contract & Arbitration Clause Drafting",
  description:
    "A dispute resolution clause written after a disagreement starts is a negotiation. Written before, it's a formality. We draft clauses that hold up when…",
  path: "/dispute-resolution/clause-drafting",
});

const STEPS = [
  { title: "Share your contract", description: "Send us the commercial contract or template you want to protect." },
  { title: "Clause drafted", description: "Our team drafts arbitration, mediation, or emergency-relief clause language suited to the deal." },
  { title: "Review & insert", description: "You review the language with your own counsel, then insert it directly into the agreement." },
];

function ClauseDraftingPage() {
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="Dispute Resolution"
        title="Contract & Arbitration Clause Drafting"
        breadcrumbs={[{ label: "Dispute Resolution", href: "/dispute-resolution" }, { label: "Clause Drafting" }]}
        intro="A dispute resolution clause written after a disagreement starts is a negotiation. Written before, it's a formality. We draft clauses that hold up when they're actually needed."
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <NumberedList items={STEPS} />
      </section>

      {/* Pre-drafted agreements (client, 7 Dec 2026): shown here and under
          Model Clauses, each with the Arb-Med-Arb clause built in. */}
      <section id="sample-agreements" className="scroll-mt-24 md:scroll-mt-64 bg-surface px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-semibold text-text">Pre-drafted sample agreements</h2>
          <p className="mt-3 max-w-3xl text-left font-body text-text-muted">
            Ready-to-use drafts in Word format, each with our most recommended dispute resolution
            clause — Hybrid Arb-Med-Arb — built in.{" "}
            <Link href="/dispute-resolution/sample-agreements" className="font-medium text-primary-ink hover:underline">
              About the sample agreements
            </Link>
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_AGREEMENTS.map((agreement) => (
              <li key={agreement.slug} className="flex flex-col rounded-lg border border-border bg-canvas p-5">
                <h3 className="font-heading text-lg font-semibold text-text">{agreement.title}</h3>
                {agreement.law && <p className="mt-1 font-mono text-xs tracking-wider text-primary-ink">{agreement.law}</p>}
                <p className="mt-2 flex-1 text-left font-body text-sm text-text-muted">{agreement.description}</p>
                <a href={agreementHref(agreement.slug)} download className="mt-4 font-body text-sm font-medium text-primary-ink hover:underline">
                  Download (.docx)
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Get your contract reviewed"
        description="Start with our free model clauses, or request tailored language for a specific agreement."
        primary={{ label: "Request a Quote", href: applyHref("drafting") }}
        secondary={{ label: "See Model Clauses", href: "/dispute-resolution/model-clauses" }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/clause-drafting", metadata);
export default editablePage("/dispute-resolution/clause-drafting", ClauseDraftingPage, metadata);
