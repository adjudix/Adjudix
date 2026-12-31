import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { EnglishVersion } from "@/components/i18n/english-version";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { applyHref } from "@/lib/apply-forms";
import { agreementHref, SAMPLE_AGREEMENTS } from "@/lib/sample-agreements";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Sample Agreements",
  description:
    "Pre-drafted sample agreements in Word format — rent agreement, partnership deed, service agreement, NDA, and sale of goods — each with the Hybrid Arb-Med-Arb dispute resolution clause.",
  path: "/dispute-resolution/sample-agreements",
});

// A separate section for pre-drafted agreements (client, 7 Dec 2026), each
// with the latest Arb-Med-Arb model clause built in.
function SampleAgreementsPage() {
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="Rules & Governance"
        title="Pre-Drafted Sample Agreements"
        breadcrumbs={[{ label: "Dispute Resolution", href: "/dispute-resolution" }, { label: "Sample Agreements" }]}
        intro="Ready-to-use drafts in Word format, each with our most recommended dispute resolution clause — Hybrid Arb-Med-Arb — already built in. Download, fill in the parts in square brackets, and sign."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <ul className="grid gap-4 md:grid-cols-2">
          {SAMPLE_AGREEMENTS.map((agreement) => (
            <li key={agreement.slug} className="flex flex-col rounded-lg border border-border bg-surface p-6">
              <h2 className="font-heading text-xl font-semibold text-text">{agreement.title}</h2>
              {agreement.law && <p className="mt-1 font-mono text-xs tracking-wider text-primary-ink">{agreement.law}</p>}
              <p className="mt-3 flex-1 text-left font-body text-sm text-text-muted">{agreement.description}</p>
              <p className="mt-3 font-body text-xs text-text-muted">Dispute resolution: Hybrid Arb-Med-Arb (Model Clause 1)</p>
              <div className="mt-5">
                <a
                  href={agreementHref(agreement.slug)}
                  download
                  className="inline-flex rounded-full bg-primary px-4 py-2 font-body text-sm font-medium text-primary-foreground hover:bg-primary-hover"
                >
                  Download (.docx)
                </a>
                <EnglishVersion href={agreementHref(agreement.slug)} className="ml-4 text-primary-ink" />
              </div>
            </li>
          ))}
        </ul>

        <aside className="mt-10 rounded-lg border-l-4 border-primary bg-surface px-6 py-5">
          <p className="font-heading text-lg font-semibold text-text">Before you sign</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-left font-body text-sm text-text-muted">
            <li>Complete every part in square brackets and delete what does not apply.</li>
            <li>Stamp duty and registration depend on the law of the State where the document is signed.</li>
            <li>
              These are sample drafts, not legal advice. The dispute resolution clause is our{" "}
              <Link href="/dispute-resolution/model-clauses#hybrid-arb-med-arb" className="font-medium text-primary-ink hover:underline">
                Model Clause 1 — Hybrid Arb-Med-Arb
              </Link>
              ; other model clauses can be swapped in.
            </li>
          </ul>
        </aside>
      </section>

      <CtaBand
        title="Need an agreement drafted for your matter?"
        description="Our drafting team prepares agreements and deeds of every kind, with a dispute resolution clause built for them."
        primary={{ label: "Get an Agreement Drafted", href: applyHref("drafting") }}
        secondary={{ label: "Model Clauses", href: "/dispute-resolution/model-clauses" }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/sample-agreements", metadata);
export default editablePage("/dispute-resolution/sample-agreements", SampleAgreementsPage, metadata);
