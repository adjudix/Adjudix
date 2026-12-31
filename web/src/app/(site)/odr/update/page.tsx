import { editableMetadata, editablePage } from "@/lib/pages/editable";
import { PageHeader } from "@/components/layout/page-header";
import { ApplyFormBody } from "@/components/patterns/apply-form";
import { getFeeSchedule } from "@/lib/content/data";
import { FORM_DEFAULTS, getForm } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { FeeUpdate } from "./fee-update";

const metadata = pageMetadata({
  title: "Update Case Details",
  description:
    "Parties, documents, witnesses, experts or the claim changed after filing? Enter the new details to see the recalculated fee and tell the Secretariat.",
  path: "/odr/update",
});

async function UpdateCasePage() {
  const [form, schedule] = await Promise.all([getForm("odr-update"), getFeeSchedule()]);
  const config = form ?? FORM_DEFAULTS["odr-update"];
  return (
    <main className="bg-canvas flex-1">
      <PageHeader
        eyebrow="ODR Platform"
        title="Update Case Details"
        breadcrumbs={[{ label: "ODR Platform", href: "/odr" }, { label: "Update Case Details" }]}
        intro={config.intro}
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <FeeUpdate schedule={schedule}>
          <ApplyFormBody form={config} />
        </FeeUpdate>
      </section>
    </main>
  );
}

// The console can replace this page with blocks (see lib/pages/editable).
export const generateMetadata = editableMetadata("/odr/update", metadata);
export default editablePage("/odr/update", UpdateCasePage, metadata);
