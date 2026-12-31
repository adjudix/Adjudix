import type { ApplyForm } from "@/lib/apply-forms";

// The ODR forms, on their own pages (/odr/file, /odr/respond, /odr/update) rather
// than as /apply modals. Their titles name the form in the Secretariat's
// email and the visitor's acknowledgement.

export const ODR_FILING: ApplyForm = {
  slug: "odr-file",
  kind: "filing",
  title: "New dispute filing",
  intro: "Tell us about your dispute. We'll confirm your dispute-type panel and an indicative fee before anything is finalized.",
  section: { label: "ODR Platform", href: "/odr" },
  sections: [
    { title: "The dispute", fields: ["disputeType", "amount", "feeDetails", "message"] },
    { title: "The parties", fields: ["claimant", "respondent"] },
    { title: "Documents", fields: ["attachments"], description: "Agreements, notices, invoices: anything that shows what happened." },
    { title: "Your details", fields: ["name", "organization", "email", "phone", "declaration"] },
  ],
  fields: [
    {
      name: "disputeType",
      label: "Dispute type",
      type: "select",
      required: true,
      options: [
        "Debt Recovery & Financial Claims",
        "Property Disputes",
        "Contractual Disputes",
        "Construction Disputes",
        "Intellectual Property Disputes",
        "Employer–Employee Disputes",
        "Tenancy Disputes",
        "Insurance Claims",
        "Partnership Disputes",
        "Not Listed Otherwise",
      ],
    },
    { name: "amount", label: "Amount in dispute or case valuation (₹)", type: "text" },
    // Filled in from the fee calculator the visitor came from (lib/fee-details).
    { name: "feeDetails", label: "Fee calculator details (optional)", type: "textarea" },
    { name: "claimant", label: "Claimant name(s)", required: true },
    { name: "respondent", label: "Respondent name(s)", required: true },
    { name: "declaration", label: "The details entered are true to the best of my knowledge.", type: "checkbox", required: true },
  ],
  messageLabel: "Message (brief)",
  attachmentsLabel: "Attach relevant documents",
  submitLabel: "Submit Filing",
  successTitle: "Filing received",
  successBody:
    "Thank you — our Secretariat will review your filing and appoint a neutral from our Professional Panel for the relevant practice area. You'll receive a case reference number shortly.",
};

// The three boxes of an Adjudix case reference.
const CASE_REFERENCE: ApplyForm["fields"][number] = {
  name: "caseReference",
  label: "Case reference",
  required: true,
  group: [
    {
      name: "caseType",
      label: "Case type",
      type: "select",
      options: [
        "Arbitration",
        "Mediation",
        "Conciliation",
        "Adjudix Lok Adalat",
        "Emergency Arbitration",
        "Arb-Med-Arb",
        "Med-Arb",
        "Corporate ADR",
        "Other / not listed",
      ],
    },
    { name: "caseNumber", label: "Case number" },
    { name: "caseYear", label: "Year", inputMode: "numeric" },
  ],
};

export const ODR_RESPONSE: ApplyForm = {
  slug: "odr-respond",
  kind: "filing",
  title: "Response to a dispute",
  intro: "Been named as a respondent in a case? Enter your reference number below to confirm your participation and view the claim against you.",
  section: { label: "ODR Platform", href: "/odr" },
  sections: [
    { title: "The case", fields: ["caseReference", "relationship", "message"] },
    { title: "Documents", fields: ["attachments"] },
    { title: "Your details", fields: ["name", "organization", "email", "phone"] },
  ],
  fields: [
    CASE_REFERENCE,
    { name: "relationship", label: "Your relationship to the case" },
  ],
  attachmentsLabel: "Attach documents",
  submitLabel: "Submit Response",
  successTitle: "Response recorded",
  successBody: "Thank you — you'll receive access to the case file and next steps by email.",
};

export const ODR_UPDATE: ApplyForm = {
  slug: "odr-update",
  kind: "filing",
  title: "Change in case details",
  intro:
    "Have the parties, documents, witnesses, experts or the claim changed since the case was filed? Enter the details as filed and as they are now. The fee is recalculated as you type.",
  section: { label: "ODR Platform", href: "/odr" },
  sections: [
    { title: "The case", fields: ["caseReference", "feeDetails", "message"] },
    { title: "Documents", fields: ["attachments"] },
    { title: "Your details", fields: ["name", "organization", "email", "phone", "declaration"] },
  ],
  fields: [
    CASE_REFERENCE,
    // Written by the recalculation above the form (odr/update/fee-update).
    { name: "feeDetails", label: "Recalculated fee", type: "textarea" },
    { name: "declaration", label: "The details entered are true to the best of my knowledge.", type: "checkbox", required: true },
  ],
  messageLabel: "What has changed (brief)",
  attachmentsLabel: "Attach documents",
  submitLabel: "Send the Change",
  successTitle: "Change received",
  successBody: "Thank you — the Secretariat will check the new details and confirm any additional fee in writing.",
};
