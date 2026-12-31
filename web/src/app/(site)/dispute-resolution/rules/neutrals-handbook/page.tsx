import { EnglishVersion } from "@/components/i18n/english-version";
import { editableMetadata, editablePage } from "@/lib/pages/editable";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import HANDBOOK from "@/lib/neutrals-handbook.json";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Handbook for Panel Neutrals",
  description:
    "How arbitrators, mediators, conciliators, emergency arbitrators, and Neutral Tribunals on the Adjudix panel apply the Adjudix Code of ADR Procedure, 2026 in practice.",
  path: "/dispute-resolution/rules/neutrals-handbook",
});

// The handbook for empanelled neutrals (client, 7 Dec 2026). Its text is in
// lib/neutrals-handbook.json, shared with the Word download built by
// scripts/sample-agreements/build.py.
function NeutralsHandbookPage() {
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="Rules & Governance"
        title={HANDBOOK.title}
        breadcrumbs={[
          { label: "Dispute Resolution", href: "/dispute-resolution" },
          { label: "Rules & Governance", href: "/dispute-resolution/rules" },
          { label: "Neutrals' Handbook" },
        ]}
        intro={HANDBOOK.intro}
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Sections of the handbook">
            <ol className="flex flex-wrap gap-x-4 gap-y-2 font-body text-sm">
              {HANDBOOK.sections.map((section, i) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-primary-ink hover:underline">
                    {i + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <a
          href="/handbooks/handbook-for-panel-neutrals.docx"
          download
          className="mt-6 inline-flex rounded-full bg-primary px-4 py-2 font-body text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          Download the Handbook (.docx)
        </a>
        <EnglishVersion href="/handbooks/handbook-for-panel-neutrals.docx" className="ml-5 text-primary-ink" />

        <div className="mt-12 flex flex-col gap-12">
          {HANDBOOK.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 md:scroll-mt-64">
              <span className="font-mono text-xs tracking-widest uppercase text-primary-ink">Part {i + 1}</span>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-text">{section.title}</h2>
              <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 text-left font-body text-text-muted">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-12 text-left font-body text-sm text-text-muted">
          The full text of every rule is in the{" "}
          <Link href="/dispute-resolution/rules/code-of-procedure" className="font-medium text-primary-ink hover:underline">
            Adjudix Code of ADR Procedure
          </Link>
          , which prevails over this Handbook.
        </p>
      </section>

      <CtaBand
        title="Join our Professional Panel"
        primary={{ label: "Apply to the Panel", href: "/apply/panel" }}
        secondary={{ label: "Our Professional Panel", href: "/panel" }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/rules/neutrals-handbook", metadata);
export default editablePage("/dispute-resolution/rules/neutrals-handbook", NeutralsHandbookPage, metadata);
