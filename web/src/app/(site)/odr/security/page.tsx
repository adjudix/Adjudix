import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { applyHref } from "@/lib/apply-forms";
import { pageMetadata } from "@/lib/seo";
import { SETTLEMENT_EFFECT } from "@/lib/settlement";

const metadata = pageMetadata({
  title: "Security & Enforceability",
  description:
    "A dispute resolved online is only worth something if the outcome actually holds up. Here's the legal and data-security basis behind every case filed through…",
  path: "/odr/security",
});

const POINTS = [
  {
    title: "Statutory basis",
    body: "Arbitration proceedings are governed by the Arbitration and Conciliation Act, 1996; mediation and conciliation by the Mediation Act, 2023 and Part III of the 1996 Act respectively.",
  },
  {
    title: "Enforceability",
    body: `Arbitral awards are enforceable as a decree of a civil court. A settlement reached in mediation or conciliation is recorded in writing. ${SETTLEMENT_EFFECT}`,
  },
  {
    title: "Confidentiality",
    body: "Case documents and hearing content are confidential to the parties and the appointed neutral, disclosed only where the parties agree or the law requires it.",
  },
  {
    title: "Data handling",
    body: "Personal and case data submitted through the ODR Platform is used only for administering your case, consistent with applicable data protection law.",
  },
];

function SecurityPage() {
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="ODR Platform"
        title="Security & Enforceability"
        breadcrumbs={[{ label: "ODR Platform", href: "/odr" }, { label: "Security & Enforceability" }]}
        intro="A dispute resolved online is only worth something if the outcome actually holds up. Here's the legal and data-security basis behind every case filed through the ODR Platform."
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="divide-y divide-border border-t border-b border-border">
          {POINTS.map((point) => (
            <div key={point.title} className="py-6">
              <h2 className="font-heading text-lg font-semibold text-text">{point.title}</h2>
              <p className="mt-2 font-body text-sm text-text-muted">{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Questions about how your case is handled?"
        primary={{ label: "Contact Us", href: applyHref("enquiry") }}
        secondary={{ label: "Read Our Privacy Policy", href: "/privacy" }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/odr/security", metadata);
export default editablePage("/odr/security", SecurityPage, metadata);
