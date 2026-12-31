import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/layout/cta-band";
import { IdentityNote } from "@/components/patterns/member-card";
import { PANEL_CATEGORIES, PANEL_CONFIDENTIALITY } from "@/lib/members";
import { applyHref } from "@/lib/apply-forms";
import { pageMetadata } from "@/lib/seo";

const metadata = pageMetadata({
  title: "Our Professional Panel",
  description:
    "Retired judges, senior advocates, lawyers, chartered accountants, company secretaries, engineers, architects, and other professionals — vetted and bound by the Adjudix Code.",
  path: "/panel",
});

// The panel is shown by category only (client, 7 Dec 2026): names are kept
// confidential for fair and unbiased adjudication, and given on request with
// a valid reason.
function PanelPage() {
  const { title, body, requestTitle, requestBody, email } = PANEL_CONFIDENTIALITY;
  const subject = encodeURIComponent("Request for the list of experts on the Professional Panel");
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="Dispute Resolution"
        title="Our Professional Panel"
        intro="Retired judges, senior advocates, international neutrals, Advocates-on-Record of the Supreme Court of India, retired civil servants and armed forces officers, lawyers, chartered accountants, company secretaries, engineers, architects, interior designers, and corporate officials — vetted before appointment to any case and bound by the Adjudix Code of ADR Procedure, 2026."
      />

      <section className="mx-auto max-w-6xl px-6 pt-16">
        <IdentityNote title={title} body={body} />
      </section>

      <section aria-labelledby="panel-categories" className="mx-auto max-w-6xl px-6 py-12">
        <h2 id="panel-categories" className="font-heading text-2xl font-semibold text-text">
          Categories of our panel
        </h2>
        <p className="mt-2 max-w-2xl font-body text-sm text-text-muted">
          Every matter is assigned to a neutral from the stream it calls for.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PANEL_CATEGORIES.map((category, i) => (
            <li key={category.title} className="flex h-full flex-col rounded-lg border border-border bg-surface p-6">
              <span className="font-mono text-xs font-semibold text-primary-ink">{toRoman(i + 1)}.</span>
              <h3 className="mt-2 font-heading text-lg font-semibold text-text">{category.title}</h3>
              <p className="mt-2 text-left font-body text-sm text-text-muted">{category.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="panel-request" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-lg border border-primary/30 bg-surface px-6 py-6 md:px-8">
          <h2 id="panel-request" className="font-heading text-xl font-semibold text-text">
            {requestTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-left font-body text-sm text-text-muted">{requestBody}</p>
          <a
            href={`mailto:${email}?subject=${subject}`}
            className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 font-body text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Mail us at {email}
          </a>
        </div>
      </section>

      <CtaBand
        title="Apply to join our panel"
        description="Retired judges, senior advocates, international neutrals, Advocates-on-Record, retired civil servants and armed forces officers, lawyers, chartered accountants, company secretaries, engineers, architects, interior designers, and corporate officials with relevant experience can apply."
        primary={{ label: "Apply to the Panel", href: applyHref("panel") }}
        secondary={{ label: "Handbook for Panel Neutrals", href: "/dispute-resolution/rules/neutrals-handbook" }}
      />
    </main>
  );
}

const ROMAN: [number, string][] = [[10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]];
function toRoman(n: number) {
  let out = "";
  for (const [value, numeral] of ROMAN) while (n >= value) { out += numeral; n -= value; }
  return out;
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/panel", metadata);
export default editablePage("/panel", PanelPage, metadata);
