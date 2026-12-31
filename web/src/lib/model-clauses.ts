// The Institute's model dispute resolution clauses, word for word as the
// client supplied them (7 Dec 2026), under the Adjudix Code of ADR Procedure,
// 2026 (as amended). Each clause is complete in itself; square brackets mark
// the parts to be completed or chosen. `lead` is a paragraph's bold run-in
// heading, where it has one.

export interface ClauseParagraph {
  number: string;
  lead?: string;
  text: string;
}

export interface ClauseVariant {
  /** e.g. "1.1" */
  number: string;
  title: string;
  paragraphs: ClauseParagraph[];
  /** Text after the numbered paragraphs, such as signature lines. */
  closing?: string;
}

export interface ModelClause {
  number: string;
  slug: string;
  title: string;
  /** One line on when to use it, shown above the clause. */
  useWhen: string;
  /** The clause the Institute recommends above the others (client: Arb-Med-Arb). */
  recommended?: boolean;
  variants: ClauseVariant[];
}

export const MODEL_CLAUSES: ModelClause[] = [
  {
    number: "1",
    slug: "hybrid-arb-med-arb",
    title: "Hybrid Arb-Med-Arb Clause",
    recommended: true,
    useWhen: "Arbitration begins, pauses for mediation by the same Neutral Tribunal, and resumes for a final award if mediation fails.",
    variants: [
      {
        number: "1",
        title: "Hybrid Arb-Med-Arb Clause",
        paragraphs: [
          { number: "1.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall be finally resolved by Hybrid Arb-Med-Arb administered by the Adjudix Dispute Resolution Institute (\"Adjudix\") (www.adjudixADR.com) through a [Sole] Neutral Tribunal, under the Adjudix Code of ADR Procedure in force at commencement (the \"Code\")." },
          { number: "1.2", text: "The Neutral Tribunal shall be appointed by Adjudix from its Panel, unless the Parties, by express mutual written consent, nominate a particular neutral and seek only administration of the procedure by Adjudix." },
          { number: "1.3", text: "The arbitration shall stand stayed while the Neutral Tribunal mediates for 30 days under Section 30 of the Arbitration and Conciliation Act, 1996 (the \"Act\"), which the Parties may extend in writing by up to 30 more days. Any settlement shall be recorded as an award on agreed terms." },
          { number: "1.4", text: "Before the Neutral Tribunal is constituted, a Party may seek urgent interim relief from an Emergency Arbitrator appointed by Adjudix from its Panel under the Code. Unless Adjudix directs otherwise, or the Parties have nominated a neutral as provided above, the Emergency Arbitrator shall continue as the Neutral Tribunal." },
          { number: "1.5", text: "If the Neutral Tribunal is of the opinion that an emergency exists, it may defer the mediation stage, hear the Parties on interim relief and pass such interim order under Section 17 of the Act as it deems fit. The mediation shall then proceed under this clause and the Code, and the 30-day period shall run from the date of that order or decision." },
          { number: "1.6", text: "If the Dispute is not settled, the same Neutral Tribunal shall continue as arbitral tribunal and render a final and binding award. Information given in a private session shall not be relied on unless disclosed to the other Party. If the law bars the Neutral Tribunal from continuing, Adjudix shall appoint another arbitrator from its Panel." },
          { number: "1.7", text: "Seat: [City]. Language: English. Venue: online or offline, as agreed or as the Neutral Tribunal directs. Governing law: India. The courts at [City] shall have exclusive jurisdiction under the Act." },
          { number: "1.8", lead: "Binding Agreement and Section 8:", text: "This clause is an arbitration agreement under Section 7 of the Act, and no Party shall pursue a Dispute before any court except as the Act permits. If a matter covered by this clause is brought before any judicial authority, either Party may apply under Section 8 of the Act, or plead this clause in defence, not later than its first statement on the substance of the dispute, for the Parties to be referred to arbitration under the Code." },
        ],
      },
    ],
  },
  {
    number: "2",
    slug: "hybrid-med-arb",
    title: "Hybrid Med-Arb Clause",
    useWhen: "Mediation first; if it fails, arbitration before a different neutral.",
    variants: [
      {
        number: "2",
        title: "Hybrid Med-Arb Clause",
        paragraphs: [
          { number: "2.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall be resolved by Hybrid Med-Arb administered by the Adjudix Dispute Resolution Institute (\"Adjudix\") (www.adjudixADR.com) under the Adjudix Code of ADR Procedure in force at commencement (the \"Code\")." },
          { number: "2.2", text: "The Dispute shall first be mediated by a mediator appointed by Adjudix from its Panel, unless the Parties, by express mutual written consent, nominate a particular mediator and seek only administration of the procedure by Adjudix. The mediation shall last 30 days from appointment, which the Parties may extend in writing by up to 30 more days. A signed settlement shall bind the Parties." },
          { number: "2.3", text: "At any stage before the arbitration begins, a Party may seek urgent interim relief from an Emergency Arbitrator appointed by Adjudix from its Panel, other than the mediator. If the Emergency Arbitrator is of the opinion that an emergency exists, the Parties shall be heard and an interim order may be passed under Section 17 of the Arbitration and Conciliation Act, 1996 (the \"Act\"). The mediation period shall stand paused meanwhile, and the mediation shall then begin or continue under this clause and the Code." },
          { number: "2.4", text: "If the Dispute is not settled, the Emergency Arbitrator, if any, shall act as sole arbitrator, unless Adjudix directs otherwise or the Parties have nominated an arbitrator; failing which Adjudix shall appoint a different person from its Panel. The arbitrator shall render a final and binding award. The mediator shall not act as arbitrator, counsel or witness." },
          { number: "2.5", text: "Seat: [City]. Language: English. Venue: online or offline, as agreed or as the neutral directs. Governing law: India. The courts at [City] shall have exclusive jurisdiction under the Act." },
          { number: "2.6", lead: "Binding Agreement and Section 8:", text: "This clause is an arbitration agreement under Section 7 of the Act, and no Party shall pursue a Dispute before any court except as the Act permits. If a matter covered by this clause is brought before any judicial authority, either Party may apply under Section 8 of the Act, or plead this clause in defence, not later than its first statement on the substance of the dispute, for the Parties to be referred to arbitration under the Code." },
        ],
      },
    ],
  },
  {
    number: "3",
    slug: "arbitration",
    title: "Arbitration Clause",
    useWhen: "A final, binding award, with court involvement limited to what the Act permits.",
    variants: [
      {
        number: "3",
        title: "Arbitration Clause",
        paragraphs: [
          { number: "3.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall be finally resolved by arbitration administered by the Adjudix Dispute Resolution Institute (\"Adjudix\") (www.adjudixADR.com) under the Adjudix Code of ADR Procedure in force at commencement (the \"Code\")." },
          { number: "3.2", text: "The tribunal shall be [a sole arbitrator appointed by Adjudix from its Panel, unless the Parties, by express mutual written consent, nominate a particular arbitrator and seek only administration by Adjudix] / [three arbitrators: one nominated by each Party, with the presiding arbitrator chosen by the two co-arbitrators within 15 days of the later appointment, failing which appointed by Adjudix from its Panel]. The award shall be final and binding." },
          { number: "3.3", text: "Before the tribunal is constituted, a Party may seek urgent interim relief from an Emergency Arbitrator appointed by Adjudix from its Panel under the Code. Unless Adjudix directs otherwise, or the Parties have nominated an arbitrator, the Emergency Arbitrator shall continue as sole arbitrator or, where there are three arbitrators, as presiding arbitrator." },
          { number: "3.4", text: "Seat: [City]. Language: English. Venue: online or offline, as agreed or as the tribunal directs. Governing law: India. The courts at [City] shall have exclusive jurisdiction under the Arbitration and Conciliation Act, 1996 (the \"Act\")." },
          { number: "3.5", lead: "Binding Agreement and Section 8:", text: "This clause is an arbitration agreement under Section 7 of the Act, and no Party shall pursue a Dispute before any court except as the Act permits. If a matter covered by this clause is brought before any judicial authority, either Party may apply under Section 8 of the Act, or plead this clause in defence, not later than its first statement on the substance of the dispute, for the Parties to be referred to arbitration under the Code." },
        ],
      },
    ],
  },
  {
    number: "4",
    slug: "fast-track-arbitration",
    title: "Fast-Track Arbitration Clause",
    useWhen: "A documents-only arbitration for quicker, lower-value disputes.",
    variants: [
      {
        number: "4",
        title: "Fast-Track Arbitration Clause",
        paragraphs: [
          { number: "4.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall [where the claims do not exceed ₹[amount],] be resolved by fast-track arbitration administered by the Adjudix Dispute Resolution Institute (\"Adjudix\") (www.adjudixADR.com) under the Adjudix Code of ADR Procedure in force at commencement (the \"Code\") and Section 29B of the Arbitration and Conciliation Act, 1996 (the \"Act\")." },
          { number: "4.2", text: "A sole arbitrator appointed by Adjudix from its Panel shall decide on documents, without an oral hearing unless one is necessary." },
          { number: "4.3", text: "Seat: [City]. Language: English. Governing law: India. The courts at [City] shall have exclusive jurisdiction under the Act." },
          { number: "4.4", lead: "Binding Agreement and Section 8:", text: "This clause is an arbitration agreement under Section 7 of the Act, and no Party shall pursue a Dispute before any court except as the Act permits. If a matter covered by this clause is brought before any judicial authority, either Party may apply under Section 8 of the Act, or plead this clause in defence, not later than its first statement on the substance of the dispute, for the Parties to be referred to arbitration under the Code." },
        ],
      },
    ],
  },
  {
    number: "5",
    slug: "mediation",
    title: "Mediation Clause",
    useWhen: "A required, time-bound attempt at settlement before litigation or arbitration.",
    variants: [
      {
        number: "5",
        title: "Mediation Clause",
        paragraphs: [
          { number: "5.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall first be referred to mediation administered by the Adjudix Dispute Resolution Institute (\"Adjudix\") (www.adjudixADR.com) under the Adjudix Code of ADR Procedure in force at commencement." },
          { number: "5.2", text: "No Party shall begin litigation or arbitration until mediation has been attempted for 30 days, which the Parties may extend in writing by up to 30 more days, except to seek urgent interim relief or to stop a claim from becoming time-barred." },
          { number: "5.3", text: "A signed settlement shall bind the Parties. Venue: [City], online or offline. Language: English. Proceedings are confidential." },
        ],
      },
    ],
  },
  {
    number: "6",
    slug: "conciliation",
    title: "Conciliation Clause",
    useWhen: "A conciliator who proposes settlement terms, under Part III of the Act.",
    variants: [
      {
        number: "6",
        title: "Conciliation Clause",
        paragraphs: [
          { number: "6.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall first be referred to conciliation administered by the Adjudix Dispute Resolution Institute (\"Adjudix\") (www.adjudixADR.com) under the Adjudix Code of ADR Procedure in force at commencement and Part III of the Arbitration and Conciliation Act, 1996 (the \"Act\")." },
          { number: "6.2", text: "No Party shall begin litigation or arbitration until conciliation has been attempted for [45] days, except to seek urgent interim relief or to preserve its rights." },
          { number: "6.3", text: "A settlement signed by the Parties and authenticated by the conciliator shall have effect under whichever of the following provisions is in force and applicable on the date of settlement: Sections 30, 36, 73 and 74 of the Act, and Section 27 of the Mediation Act, 2023. The conciliator shall not act as arbitrator, counsel or witness. Venue: [City], online or offline. Language: English." },
        ],
      },
    ],
  },
  {
    number: "7",
    slug: "lok-adalat",
    title: "Adjudix Lok Adalat Clause",
    useWhen: "A private, one-day settlement sitting before a separate conciliator.",
    variants: [
      {
        number: "7",
        title: "Adjudix Lok Adalat Clause",
        paragraphs: [
          { number: "7.1", text: "Any dispute, controversy, difference or claim arising out of or in connection with this Agreement, including its existence, formation, interpretation, performance, breach, termination, validity or invalidity (a \"Dispute\"), shall first be referred to the Adjudix Lok Adalat under Chapter X-A of the Adjudix Code of ADR Procedure (www.adjudixADR.com). It is conducted as conciliation under Part III of the Arbitration and Conciliation Act, 1996 (the \"Act\"), and is not a Lok Adalat under the Legal Services Authorities Act, 1987." },
          { number: "7.2", text: "No Party shall begin litigation or arbitration until a sitting has been held within [30] days, except to seek urgent interim relief or to stop a claim from becoming time-barred." },
          { number: "7.3", text: "A settlement signed by the Parties and authenticated by the presiding neutral shall have effect under whichever of the following provisions is in force and applicable on the date of settlement: Sections 30, 36, 73 and 74 of the Act, and Section 27 of the Mediation Act, 2023. Venue: [City], online or offline. Language: English." },
        ],
      },
    ],
  },
  {
    number: "8",
    slug: "submission-agreement",
    title: "Submission Agreement",
    useWhen: "For disputes that have already arisen, where the contract has no Adjudix clause.",
    variants: [
      {
        number: "8",
        title: "Submission Agreement",
        closing: "Signed on DD/MM/YYYY.\n\n[Party 1]          [Party 2]",
        paragraphs: [
          { number: "8.1", text: "The Parties refer their dispute concerning [brief description], arising under [the Agreement dated DD/MM/YYYY], to [Hybrid Arb-Med-Arb / Hybrid Med-Arb / Arbitration / Fast-Track Arbitration / Mediation / Conciliation] administered by the Adjudix Dispute Resolution Institute (www.adjudixADR.com) under the Adjudix Code of ADR Procedure, on the terms of Adjudix Model Clause [number]." },
          { number: "8.2", text: "Seat: [City]. Language: English. Governing law: India." },
        ],
      },
    ],
  },
];

/** A clause variant as plain text, ready to paste into a contract. */
export function clauseText(variant: ClauseVariant) {
  const body = variant.paragraphs
    .map((p) => `${p.number} ${p.lead ? `${p.lead} ` : ""}${p.text}`)
    .join("\n\n");
  return variant.closing ? `${body}\n\n${variant.closing}` : body;
}
