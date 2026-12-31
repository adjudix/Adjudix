import { editableMetadata, editablePage } from "@/lib/pages/editable";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { CopyButton } from "@/components/patterns/copy-button";
import { LinkButton } from "@/components/ui/link-button";
import { applyHref } from "@/lib/apply-forms";
import { getModelClauses } from "@/lib/content/data";
import { clauseText } from "@/lib/model-clauses";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Model Clauses",
  description:
    "Model dispute resolution clauses for Hybrid Arb-Med-Arb (our most recommended), Hybrid Med-Arb, arbitration, fast-track arbitration, mediation, conciliation, Adjudix Lok Adalat, and submission agreements.",
  path: "/dispute-resolution/model-clauses",
});

async function ModelClausesPage() {
  const MODEL_CLAUSES = await getModelClauses();
  const recommended = MODEL_CLAUSES.find((clause) => clause.recommended);
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="Rules & Governance"
        title="Model Dispute Resolution Clauses"
        breadcrumbs={[{ label: "Dispute Resolution", href: "/dispute-resolution" }, { label: "Model Clauses" }]}
        intro="Ready-to-insert clause language under the Adjudix Code of ADR Procedure, 2026 (as amended). Each clause is complete in itself and may be copied directly into an agreement; square brackets mark the parts to be completed or chosen."
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        {recommended && (
          <aside className="mb-10 rounded-lg border-l-4 border-primary bg-surface px-6 py-5">
            <span className="font-mono text-xs tracking-widest uppercase text-primary-ink">Most recommended</span>
            <p className="mt-2 font-heading text-xl font-semibold text-text">
              Our most recommended model clause and procedure is Hybrid Arb-Med-Arb.
            </p>
            <p className="mt-2 text-left font-body text-sm text-text-muted">
              Arbitration begins, pauses for mediation by the same Neutral Tribunal, and resumes for a
              final award if mediation fails. The parties get a real chance to settle, with interim
              relief available throughout and a binding award assured at the end — the
              Integrated Dispute-Resolution Ecosystem in one clause.{" "}
              <a href={`#${recommended.slug}`} className="font-medium text-primary-ink hover:underline">
                Go to the clause
              </a>
              .
            </p>
          </aside>
        )}

        <p className="mb-8 text-left font-body text-sm text-text-muted">
          Want the clause already in an agreement? See our{" "}
          <Link href="/dispute-resolution/sample-agreements" className="font-medium text-primary-ink hover:underline">
            pre-drafted sample agreements
          </Link>{" "}
          — rent agreement, partnership deed, and more — in Word format.
        </p>

        {/* Jump list: eight clauses is a long page. */}
        <nav aria-label="Clauses on this page">
          <ol className="grid gap-2 sm:grid-cols-2">
            {MODEL_CLAUSES.map((clause) => (
              <li key={clause.slug}>
                <a
                  href={`#${clause.slug}`}
                  className="flex items-baseline gap-3 rounded-md border border-border px-4 py-3 font-body text-sm font-medium text-text hover:border-primary hover:text-primary-ink"
                >
                  <span className="font-mono text-xs text-primary-ink">{clause.number}</span>
                  <span>
                    {clause.title}
                    {clause.recommended && (
                      <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary-ink">
                        Recommended
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14 flex flex-col gap-16">
          {MODEL_CLAUSES.map((clause) => (
            <section key={clause.slug} id={clause.slug} className="scroll-mt-24 md:scroll-mt-64">
              <span className="font-mono text-xs tracking-widest uppercase text-primary-ink">
                Clause {clause.number}
                {clause.recommended && " · Most recommended"}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-text">{clause.title}</h2>
              <p className="mt-2 font-body text-sm text-text-muted">{clause.useWhen}</p>

              <div className="mt-6 flex flex-col gap-6">
                {clause.variants.map((variant) => (
                  <article key={variant.number} className="rounded-lg border border-border bg-surface p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      {clause.variants.length > 1 ? (
                        <h3 className="font-heading text-lg font-semibold text-text">
                          <span className="mr-2 font-mono text-sm text-primary-ink">{variant.number}</span>
                          {variant.title}
                        </h3>
                      ) : (
                        <span />
                      )}
                      <CopyButton text={clauseText(variant)} />
                    </div>
                    <ol className="mt-4 flex flex-col gap-3">
                      {variant.paragraphs.map((paragraph) => (
                        <li key={paragraph.number} className="grid grid-cols-[3.25rem_1fr] gap-2 font-body text-sm text-text">
                          <span className="font-mono text-xs leading-6 text-text-muted">{paragraph.number}</span>
                          <p className="text-left leading-6">
                            {paragraph.lead && <strong className="font-semibold">{paragraph.lead} </strong>}
                            {paragraph.text}
                          </p>
                        </li>
                      ))}
                    </ol>
                    {variant.closing && (
                      <p className="mt-5 whitespace-pre-line border-t border-border pt-4 text-left font-body text-sm text-text">
                        {variant.closing}
                      </p>
                    )}
                  </article>
                ))}
              </div>

              {clause.slug === "hybrid-med-arb" && (
                <p className="mt-4 rounded-md bg-primary/10 px-4 py-3 text-left font-body text-sm text-text">
                  <strong className="font-semibold">Med-Arb always uses a different neutral</strong> for
                  the arbitration: the mediator and the arbitrator are always different persons, even if
                  the clause is silent. Parties who want one Neutral Tribunal for both stages can
                  agree in writing to proceed as Arb-Med-Arb. See Chapters XI and XI-A of the{" "}
                  <Link href="/dispute-resolution/rules/code-of-procedure" className="font-medium text-primary-ink hover:underline">
                    Adjudix Code of ADR Procedure
                  </Link>
                  .
                </p>
              )}
            </section>
          ))}
        </div>

        {/* Highlighted on the client's markup: the step from a model clause to
            the drafting service should be hard to miss. */}
        <aside className="mt-16 rounded-lg bg-hero p-8 text-text-on-hero shadow-xl md:p-10">
          <span className="font-mono text-xs tracking-widest uppercase text-primary">
            Contract &amp; Clause Drafting
          </span>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-balance md:text-3xl">
            A model clause is a starting point. Your contract deserves a clause built for it.
          </h2>
          <p className="mt-4 max-w-2xl text-left font-body text-text-on-hero-muted">
            Unusual value, cross-border parties, confidentiality, multi-tier escalation, or a seat
            that needs thought — our drafting team tailors the clause to your agreement, so it holds
            up the day a dispute arrives.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={applyHref("drafting", { service: "An ADR clause only" })}>Get a Clause Drafted</LinkButton>
            <LinkButton variant="secondaryInverse" href="/dispute-resolution/clause-drafting">
              About the Drafting Service
            </LinkButton>
          </div>
        </aside>
      </section>

      <CtaBand
        title="Need clause language tailored to your contract?"
        primary={{ label: "Contract & Clause Drafting", href: "/dispute-resolution/clause-drafting" }}
        secondary={{ label: "Get a Clause Drafted", href: applyHref("drafting", { service: "An ADR clause only" }) }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/model-clauses", metadata);
export default editablePage("/dispute-resolution/model-clauses", ModelClausesPage, metadata);
