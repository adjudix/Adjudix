import { ARTICLES } from "@/lib/articles";
import { CODE_EDITIONS } from "@/lib/code-editions";
import { CODE_TEXTS } from "@/lib/code";
import { COMPETITIONS } from "@/lib/competitions";
import { DEFAULT_FEE_SCHEDULE, type Slab } from "@/lib/fee-schedule";
import { MEMBERS, PROFESSIONS as MEMBER_PROFESSIONS, TIERS } from "@/lib/members";
import { MODEL_CLAUSES } from "@/lib/model-clauses";
import MORAL_PRINCIPLES from "@/lib/moral-principles.json";
import { STUDENT_COURSE_FEE, STUDENT_COURSES, TRAINING_TRACKS } from "@/lib/training-tracks";
import { option, type FieldSpec } from "@/lib/content/schema";

// The site's structured data, editable in the console under Collections.
// Each collection is one document (type "collection") holding either a list
// of items or a single record; `defaults` is today's content from code, used
// until the first publish. The fields are fixed here because the site's
// components expect them; admins edit, add, remove, reorder and hide items.

export interface CollectionDef {
  key: string;
  label: string;
  description: string;
  kind: "list" | "record";
  fields: FieldSpec[];
  /** List items: the field shown as each row's title, and its subtitle. */
  titleKey?: string;
  subtitleKey?: string;
  singular?: string;
  /** Shown above the editor. */
  note?: string;
  defaults: () => unknown;
}

const slab: FieldSpec[] = [
  { key: "from", label: "From (₹)", type: "number", half: true },
  { key: "to", label: "To (₹)", type: "number", nullable: true, nullLabel: "and above", half: true },
  { key: "base", label: "Fee at start (₹)", type: "number", half: true },
  { key: "percent", label: "Plus % of the amount above", type: "number", step: 0.001, half: true, help: "10.5 = 10.5%." },
  { key: "ceiling", label: "Ceiling (₹)", type: "number", nullable: true, nullLabel: "none", half: true },
];
const feeItems: FieldSpec[] = [
  { key: "item", label: "Item", type: "text", required: true },
  { key: "fee", label: "Fee (₹)", type: "number", half: true },
];
const percent = (key: string, label: string, help?: string): FieldSpec => ({ key, label, type: "number", step: 0.01, half: true, help });
// JSON has no Infinity; the open-ended last slab is stored as null.
const slabsToJson = (slabs: Slab[]) =>
  slabs.map((s) => ({ ...s, to: s.to === Infinity ? null : s.to, ceiling: s.ceiling ?? null }));

const flowStep: FieldSpec[] = [
  { key: "title", label: "Step", type: "text", required: true },
  { key: "detail", label: "Detail", type: "textarea", rows: 2 },
  {
    key: "branches",
    label: "Branches",
    type: "list",
    singular: "branch",
    titleKey: "title",
    of: [
      { key: "title", label: "Outcome", type: "text" },
      { key: "detail", label: "Detail", type: "textarea", rows: 2 },
    ],
  },
];

const codeSection: FieldSpec[] = [
  { key: "no", label: "Number", type: "text", half: true },
  { key: "since", label: "First appeared in", type: "number", half: true },
  { key: "title", label: "Title", type: "text", required: true },
  { key: "body", label: "Paragraphs", type: "strings", multiline: true, singular: "paragraph" },
  {
    key: "definitions",
    label: "Definitions",
    type: "list",
    singular: "definition",
    titleKey: "term",
    of: [
      { key: "term", label: "Term", type: "text" },
      { key: "text", label: "Meaning", type: "textarea", rows: 2 },
    ],
  },
];

export const COLLECTIONS: CollectionDef[] = [
  {
    key: "members",
    label: "Members & panel",
    description: "The Register of Members, the Professional Panel, and the members directory.",
    kind: "list",
    singular: "member",
    titleKey: "name",
    subtitleKey: "credentials",
    note: "Membership codes (H-001/26 and so on) are numbered within each tier in the order of this list, unless you type a code for a member yourself.",
    fields: [
      { key: "name", label: "Name", type: "text", required: true, placeholder: "Mr. / Mrs. / Ms. …" },
      { key: "credentials", label: "Description", type: "text", required: true, help: "Shown in the Register of Members, e.g. “Senior Advocate designated by the Hon'ble High Court of Himachal Pradesh”." },
      { key: "tier", label: "Tier", type: "select", half: true, options: Object.entries(TIERS).map(([value, tier]) => option(value, tier.label)) },
      {
        key: "profession",
        label: "Profession",
        type: "select",
        half: true,
        options: [...MEMBER_PROFESSIONS.map((p) => option(p.id, p.title)), option("students", "Students")],
      },
      {
        key: "code",
        label: "Membership code",
        type: "text",
        half: true,
        placeholder: "Automatic",
        maxLength: 40,
        help: "Leave empty to number automatically (e.g. H-004/26). Type a code to use it instead.",
      },
      { key: "panel", label: "Sits on the Professional Panel", type: "boolean" },
    ],
    defaults: () => MEMBERS.map((member) => ({ ...member, code: member.code ?? "", panel: Boolean(member.panel) })),
  },
  {
    key: "training-tracks",
    label: "Training tracks",
    description: "The six professional tracks and their fees, on the Training, Courses and course pages.",
    kind: "list",
    singular: "track",
    titleKey: "title",
    subtitleKey: "description",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true, half: true, help: "Matches the course page's address." },
      { key: "href", label: "Course page", type: "url", half: true },
      { key: "description", label: "Description", type: "textarea", rows: 2 },
      { key: "price", label: "Price (₹)", type: "number", half: true },
      { key: "mrp", label: "List price, struck through (₹)", type: "number", half: true },
    ],
    defaults: () => TRAINING_TRACKS,
  },
  {
    key: "student-courses",
    label: "Student courses",
    description: "Courses for students of law, commerce and engineering, with their token fee.",
    kind: "record",
    fields: [
      { key: "fee", label: "Token fee per course (₹)", type: "number", help: "Refunded in full once the student passes." },
      {
        key: "courses",
        label: "Courses",
        type: "list",
        singular: "course",
        titleKey: "title",
        of: [
          { key: "title", label: "Title", type: "text", required: true },
          { key: "slug", label: "Slug", type: "text", required: true },
          { key: "description", label: "Description", type: "textarea", rows: 3 },
        ],
      },
    ],
    defaults: () => ({ fee: STUDENT_COURSE_FEE, courses: STUDENT_COURSES }),
  },
  {
    key: "competitions",
    label: "Competitions",
    description: "The competitions listed on Knowledge › Competitions and on Events.",
    kind: "list",
    singular: "competition",
    titleKey: "title",
    subtitleKey: "description",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", rows: 2 },
      { key: "href", label: "Page", type: "url" },
    ],
    defaults: () => COMPETITIONS,
  },
  {
    key: "articles",
    label: "Articles",
    description: "Knowledge Centre articles at /knowledge/blog.",
    kind: "list",
    singular: "article",
    titleKey: "title",
    subtitleKey: "category",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true, half: true, help: "The article's address: /knowledge/blog/<slug>." },
      { key: "category", label: "Category", type: "text", half: true },
      { key: "summary", label: "Summary", type: "textarea", rows: 3, required: true },
      {
        key: "sections",
        label: "Sections",
        type: "list",
        singular: "section",
        titleKey: "heading",
        of: [
          { key: "heading", label: "Heading", type: "text" },
          { key: "paragraphs", label: "Paragraphs", type: "strings", multiline: true, singular: "paragraph" },
          { key: "points", label: "Bullet points", type: "strings", singular: "point" },
          { key: "flow", label: "Flow chart", type: "list", singular: "step", titleKey: "title", of: flowStep },
        ],
      },
    ],
    defaults: () => ARTICLES,
  },
  {
    key: "model-clauses",
    label: "Model clauses",
    description: "The Institute's model dispute resolution clauses, word for word.",
    kind: "list",
    singular: "clause",
    titleKey: "title",
    subtitleKey: "useWhen",
    fields: [
      { key: "number", label: "Number", type: "text", half: true },
      { key: "slug", label: "Slug", type: "text", half: true, required: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "useWhen", label: "When to use it", type: "textarea", rows: 2 },
      { key: "recommended", label: "Most recommended clause", type: "boolean" },
      {
        key: "variants",
        label: "Variants",
        type: "list",
        singular: "variant",
        titleKey: "title",
        of: [
          { key: "number", label: "Number", type: "text", half: true },
          { key: "title", label: "Title", type: "text", half: true },
          {
            key: "paragraphs",
            label: "Paragraphs",
            type: "list",
            singular: "paragraph",
            titleKey: "number",
            of: [
              { key: "number", label: "Number", type: "text", half: true },
              { key: "lead", label: "Bold run-in heading", type: "text", half: true },
              { key: "text", label: "Text", type: "textarea", rows: 4 },
            ],
          },
          { key: "closing", label: "Closing lines (e.g. signatures)", type: "textarea", rows: 3 },
        ],
      },
    ],
    defaults: () => MODEL_CLAUSES,
  },
  {
    // A new key: anything published under "fee-schedule" has the old shape
    // (per-lakh rates, small cause bands) and is left behind.
    key: "schedule-of-fees",
    label: "Schedule of Fees",
    description: "Every rate on the Fees page; the fee calculators read the same figures.",
    kind: "record",
    note: "Each slab should start at the fee the one before it ends on, so that no fee jumps.",
    fields: [
      { key: "arbitratorSlabs", label: "Arbitrator's fee, for each arbitrator", type: "list", singular: "slab", titleKey: "from", of: slab },
      { key: "adminSlabs", label: "Administrative fee", type: "list", singular: "slab", titleKey: "from", of: slab },
      { key: "filingSlabs", label: "Filing fee", type: "list", singular: "slab", titleKey: "from", of: slab },
      { key: "lokAdalatSlabs", label: "Adjudix Lok Adalat fee", type: "list", singular: "slab", titleKey: "from", of: slab },
      percent("fastTrackPercent", "Fast track addition (%)", "Added to the arbitrator's fee."),
      percent("emergencyPercent", "Emergency addition (%)", "Added to the whole regular fee."),
      percent("arbMedArbPercent", "Arb-Med-Arb total (%)", "Of the arbitration fee."),
      percent("arbMedArbArbitratorPercent", "Arb-Med-Arb arbitrator's part (%)", "Of the regular arbitrator's fee."),
      percent("mediationPercent", "Mediation and conciliation (%)", "Of the arbitration fee for a sole arbitrator."),
      { key: "mediationCap", label: "Mediation and conciliation, at most (₹)", type: "number", half: true },
      percent("lokAdalatInstitutePercent", "Lok Adalat: the Institute's part (%)", "Tax is charged on this part."),
      percent("taxPercent", "Tax on filing and administrative fees (%)"),
      percent("neutralTaxPercent", "Tax on the neutral's fee (%)", "0 until the chartered accountant confirms."),
      { key: "sittingCharge", label: "Online or local sitting, for each neutral (₹)", type: "number", half: true },
      {
        key: "international",
        label: "Fees in US dollars and pounds sterling",
        type: "object",
        fields: [
          { key: "rupeesPerUnit", label: "Rupees taken as one dollar or one pound (₹)", type: "number", step: 0.01, half: true, help: "One rate for both, so the fee is the same figure in either." },
          { key: "multiplier", label: "Times the Indian fee", type: "number", step: 0.01, half: true, help: "1.25 means 25% more. Not shown to visitors." },
        ],
      },
      {
        key: "stages",
        label: "Payment stages (%)",
        type: "object",
        fields: [
          { key: "arbitration", label: "Arbitration: four instalments", type: "numbers", singular: "instalment" },
          {
            key: "arbMedArb",
            label: "Arb-Med-Arb",
            type: "object",
            fields: [
              percent("filing", "On filing"),
              percent("mediation", "Before mediation"),
              percent("settled", "If settled"),
              { key: "notSettled", label: "If not settled: two instalments", type: "numbers", singular: "instalment" },
              { key: "noMediation", label: "If mediation cannot begin: three instalments", type: "numbers", singular: "instalment" },
            ],
          },
          { key: "mediation", label: "Mediation and conciliation: two instalments", type: "numbers", singular: "instalment" },
        ],
      },
      {
        key: "points",
        label: "Matters that cannot be calculated in money",
        type: "object",
        fields: [
          { key: "start", label: "Starting points", type: "number", half: true },
          {
            key: "nature",
            label: "Nature of the dispute",
            type: "list",
            singular: "kind",
            titleKey: "label",
            of: [
              { key: "label", label: "Kind", type: "text", required: true },
              { key: "points", label: "Points", type: "number", half: true },
            ],
          },
          { key: "party", label: "Each party after the first two", type: "number", half: true },
          { key: "documentsPer", label: "Documents in one lot", type: "number", half: true },
          { key: "documents", label: "Each further lot of documents", type: "number", half: true },
          { key: "witness", label: "Each ordinary witness", type: "number", half: true },
          { key: "expert", label: "Each expert witness", type: "number", half: true },
          { key: "freeQuestions", label: "Questions not counted", type: "number", half: true },
          { key: "question", label: "Each further question", type: "number", half: true },
          { key: "agreement", label: "Each agreement after the first", type: "number", half: true },
          { key: "inspection", label: "Site inspection or technical examination", type: "number", half: true },
          { key: "rupeesPerPoint", label: "Rupees for a point (₹)", type: "number", half: true },
          { key: "minimum", label: "Lowest valuation (₹)", type: "number", half: true },
        ],
      },
      {
        key: "registration",
        label: "Other registration charges",
        type: "object",
        fields: [
          { key: "regular", label: "Claims of ₹5,00,000 and above", type: "list", singular: "charge", titleKey: "item", of: feeItems },
          { key: "smallCause", label: "Claims below ₹5,00,000", type: "list", singular: "charge", titleKey: "item", of: feeItems },
        ],
      },
      {
        key: "bandedFees",
        label: "Additional fees",
        type: "object",
        fields: [
          { key: "bands", label: "Bands", type: "strings", singular: "band" },
          {
            key: "rows",
            label: "Rows",
            type: "list",
            singular: "row",
            titleKey: "item",
            of: [
              { key: "item", label: "Item", type: "text" },
              { key: "fees", label: "Fee in each band (₹)", type: "numbers", singular: "fee" },
              { key: "smallCause", label: "Claims below ₹5,00,000 (₹)", type: "number" },
            ],
          },
        ],
      },
    ],
    defaults: () => ({
      ...DEFAULT_FEE_SCHEDULE,
      arbitratorSlabs: slabsToJson(DEFAULT_FEE_SCHEDULE.arbitratorSlabs),
      adminSlabs: slabsToJson(DEFAULT_FEE_SCHEDULE.adminSlabs),
      filingSlabs: slabsToJson(DEFAULT_FEE_SCHEDULE.filingSlabs),
      lokAdalatSlabs: slabsToJson(DEFAULT_FEE_SCHEDULE.lokAdalatSlabs),
    }),
  },
  {
    key: "code-editions",
    label: "Code editions",
    description: "The editions of the Code of ADR Procedure, their summaries and PDFs.",
    kind: "list",
    singular: "edition",
    titleKey: "edition",
    subtitleKey: "year",
    fields: [
      { key: "year", label: "Year", type: "text", required: true, half: true },
      { key: "edition", label: "Edition", type: "text", half: true },
      { key: "current", label: "Current edition", type: "boolean" },
      { key: "summary", label: "Summary", type: "textarea", rows: 2 },
      { key: "additions", label: "What it added", type: "strings", singular: "addition" },
      { key: "sections", label: "Sections", type: "number", half: true },
      { key: "pages", label: "Pages", type: "number", half: true },
      { key: "principles", label: "Moral principles", type: "number", half: true },
      { key: "pdf", label: "PDF", type: "url", half: true, help: "Upload a new PDF in Media and paste its address." },
    ],
    defaults: () => CODE_EDITIONS.map((edition) => ({ ...edition, current: Boolean(edition.current) })),
  },
  {
    key: "code-texts",
    label: "Code of Procedure text",
    description: "The full text of each edition, read on the site section by section.",
    kind: "list",
    singular: "edition",
    titleKey: "title",
    note: "This text is also printed in the edition's PDF. After changing it, upload a matching PDF in Media and update the edition's PDF address.",
    fields: [
      { key: "year", label: "Year", type: "number", half: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "note", label: "Note", type: "textarea", rows: 2 },
      { key: "intro", label: "Preamble", type: "strings", multiline: true, singular: "recital" },
      {
        key: "principles",
        label: "Moral principles",
        type: "list",
        singular: "principle",
        titleKey: "title",
        of: [
          { key: "title", label: "Title", type: "text" },
          { key: "body", label: "Text", type: "textarea", rows: 4 },
        ],
      },
      { key: "close", label: "Closing of the preamble", type: "textarea", rows: 2 },
      {
        key: "parts",
        label: "Parts",
        type: "list",
        singular: "part",
        titleKey: "title",
        of: [
          { key: "no", label: "Number", type: "text", half: true },
          { key: "title", label: "Title", type: "text", half: true },
          {
            key: "chapters",
            label: "Chapters",
            type: "list",
            singular: "chapter",
            titleKey: "title",
            of: [
              { key: "no", label: "Number", type: "text", half: true },
              { key: "since", label: "First appeared in", type: "number", half: true },
              { key: "title", label: "Title", type: "text" },
              { key: "sections", label: "Sections", type: "list", singular: "section", titleKey: "title", of: codeSection },
            ],
          },
        ],
      },
      { key: "closingNote", label: "Closing note", type: "textarea", rows: 2 },
    ],
    defaults: () => CODE_TEXTS,
  },
  {
    key: "moral-principles",
    label: "Moral Code",
    description: "The Moral Principles on About › Moral Code.",
    kind: "record",
    fields: [
      { key: "edition", label: "Edition", type: "number" },
      {
        key: "principles",
        label: "Principles",
        type: "list",
        singular: "principle",
        titleKey: "title",
        of: [
          { key: "title", label: "Title", type: "text", required: true },
          { key: "body", label: "Text", type: "textarea", rows: 4 },
        ],
      },
    ],
    defaults: () => MORAL_PRINCIPLES,
  },
];

export function getCollectionDef(key: string) {
  return COLLECTIONS.find((collection) => collection.key === key);
}
