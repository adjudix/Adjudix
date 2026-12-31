import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { PageHeader } from "@/components/layout/page-header";
import { EnglishVersion } from "@/components/i18n/english-version";
import Link from "next/link";
import { CtaBand } from "@/components/layout/cta-band";
import { getCodeEditions } from "@/lib/content/data";
import { CodeExplainer } from "@/components/patterns/code-explainer";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Code of ADR Procedure",
  description:
    "The single procedure that governs every case Adjudix administers, regardless of mechanism or value — published in advance so no party is ever negotiating…",
  path: "/dispute-resolution/rules/code-of-procedure",
});

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

// Edition history per the client's blueprint: 2018 first edition, 2021 added
// Online Dispute Resolution, 2026 covers every mechanism. Newest first here.

const READ = (year: string, anchor = "") => `/dispute-resolution/rules/code-of-procedure/${year}${anchor}`;

const PARTS = [
  { title: "Part I · Preliminary & General Provisions", body: "Scope, definitions, party autonomy, and the Online Dispute Resolution platform — e-filing, digital service, and electronic signatures." },
  { title: "Part II · Common Procedural Rules", body: "Commencement and pleadings, case management, virtual, physical, and hybrid hearings, interim measures, and evidence." },
  { title: "Part III · Arbitration Procedure", body: "The arbitral tribunal, emergency arbitration, fast-track procedure, and the making, form, and correction of awards." },
  { title: "Part IV · Mediation & Conciliation Procedures", body: "Mediation, conciliation, and the Adjudix Lok Adalat — a one-day sitting for confidential settlement proposals." },
  { title: "Part V · Hybrid Processes (Med-Arb and Arb-Med-Arb)", body: "The Med-Arb Protocol with separate neutrals, and the Arb-Med-Arb Protocol — one Neutral Tribunal that mediates within the arbitration and then decides — with consent, interim relief, and protection of mediation disclosures." },
  { title: "Part VI · Corporate & Commercial ADR", body: "Shareholder and board disputes, cross-border commercial ADR, financial and M&A disputes, and IP and technology disputes." },
  { title: "Part VII · Enforcement, Costs, & Miscellaneous", body: "Implementation and enforcement of awards in India and abroad, fees and costs, confidentiality, ethics, and grievance redressal." },
];

async function CodeOfProcedurePage() {
  const CODE_EDITIONS = await getCodeEditions();
  const VERSIONS = [...CODE_EDITIONS].reverse();
  const CURRENT = CODE_EDITIONS.find((edition) => edition.current) ?? CODE_EDITIONS[CODE_EDITIONS.length - 1];
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="The Adjudix Rule Book"
        title="The Adjudix Code of ADR Procedure, 2026"
        breadcrumbs={[
          { label: "Dispute Resolution", href: "/dispute-resolution" },
          { label: "Rules & Governance", href: "/dispute-resolution/rules" },
          { label: "Adjudix Code of ADR Procedure" },
        ]}
        intro="The single procedure that governs every case Adjudix administers, regardless of mechanism or value — published in advance so no party is ever negotiating process after a dispute has already begun."
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <CodeExplainer className="mb-12" />
        <div className="divide-y divide-border border-t border-b border-border">
          {PARTS.map((section, i) => (
            <Link
              key={section.title}
              href={READ(CURRENT.year, `#part-${ROMAN[i].toLowerCase()}`)}
              className="group flex items-start justify-between gap-6 py-6"
            >
              <div>
                <h2 className="font-heading text-lg font-semibold text-text group-hover:text-primary-ink">{section.title}</h2>
                <p className="mt-2 font-body text-sm text-text-muted">{section.body}</p>
              </div>
              <span className="mt-1 shrink-0 font-body text-sm font-medium text-primary-ink" aria-hidden="true">
                Read &rarr;
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 font-body text-sm text-text-muted">
          Every edition opens with a Preamble of{" "}
          <Link href="/about/moral-code" className="font-medium text-primary-ink hover:underline">
            Moral Principles
          </Link>{" "}
          that bind the Institute and every neutral acting under the Code.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={READ(CURRENT.year)} className={buttonVariants({ variant: "primary", size: "lg" })}>
            Read the {CURRENT.year} Code online
          </Link>
          <a href={CURRENT.pdf} download className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Download PDF
          </a>
          <EnglishVersion href={CURRENT.pdf} className="self-center text-primary-ink" />
        </div>
      </section>

      <section id="editions" className="bg-surface px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl font-semibold text-text">Editions</h2>
          <ul className="mt-6 divide-y divide-border border-t border-b border-border">
            {VERSIONS.map((version) => (
              <li key={version.year} className="flex gap-6 py-5">
                <span className="w-16 shrink-0 font-mono text-lg font-semibold text-text">
                  {version.year}
                </span>
                <div>
                  <p className="font-body text-sm text-text-muted">
                    <strong className="font-medium text-text">{version.edition}.</strong>{" "}
                    {version.summary}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-body text-sm font-medium text-primary-ink">
                    <Link href={READ(version.year)} className="hover:underline">
                      Read online &rarr;
                    </Link>
                    <a href={version.pdf} download className="hover:underline">
                      Download PDF
                    </a>
                    <EnglishVersion href={version.pdf} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="See the procedure in the platform"
        description="The ODR Platform applies this Code automatically at every step of your case."
        primary={{ label: "ODR Platform", href: "/odr" }}
        secondary={{ label: "Model Clauses", href: "/dispute-resolution/model-clauses" }}
      />
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/dispute-resolution/rules/code-of-procedure", metadata);
export default editablePage("/dispute-resolution/rules/code-of-procedure", CodeOfProcedurePage, metadata);
