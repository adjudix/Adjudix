// Panel arbitrators and members, from the client's "Panel Arbitrators and
// list of members" sheet (Oct 2026). Names and credentials only — no
// photographs are published (see IDENTITY_NOTE). Shared by Our Professional
// Panel and Our Esteemed Members.

export type MembershipTier = "honorary" | "fellow" | "associate" | "affiliate" | "student";
export type Profession = "lawyers" | "ca-cs" | "engineers" | "architects" | "corporate" | "students";

export interface Member {
  name: string;
  credentials: string;
  tier: MembershipTier;
  profession: Profession;
  // Sits on Our Professional Panel as an arbitrator.
  panel?: boolean;
  // A code set by hand in the console, in place of the automatic one.
  code?: string;
}

// `codePrefix` starts each membership code in the Register of Members, as in
// the client's scheme (Oct 2026): H-001/26, F-001/26, A-, Af-, S-.
export const TIERS: Record<
  MembershipTier,
  { label: string; postNominal: string; stars: number | "beyond"; codePrefix: string }
> = {
  honorary: { label: "Honorary Member", postNominal: "HADR-i", stars: "beyond", codePrefix: "H" },
  fellow: { label: "Fellow Member", postNominal: "FADR-i", stars: 5, codePrefix: "F" },
  associate: { label: "Associate Member", postNominal: "AADR-i", stars: 4, codePrefix: "A" },
  affiliate: { label: "Affiliate Member", postNominal: "AfADR-i", stars: 3, codePrefix: "Af" },
  student: { label: "Student Member", postNominal: "SADR-i", stars: 2, codePrefix: "S" },
};

export const PROFESSIONS: { id: Profession; numeral: string; title: string; description: string }[] = [
  { id: "lawyers", numeral: "I", title: "Lawyers", description: "Advocates of the Supreme Court and High Courts, government and corporate counsel." },
  { id: "ca-cs", numeral: "II", title: "CA / CS", description: "Chartered accountants and company secretaries for financial, accounts, and corporate disputes." },
  { id: "engineers", numeral: "III", title: "Engineers", description: "Civil and IT engineers for construction, technology, and technical disputes." },
  { id: "architects", numeral: "IV", title: "Architects & Interior Designers", description: "Architects and interior designers for design, construction, fit-out, and property disputes." },
  { id: "corporate", numeral: "V", title: "Corporate Officials", description: "Senior corporate officials for commercial, management, and workplace disputes." },
];

// The streams our Professional Panel is drawn from, in the client's order
// (7 and 24 Dec 2026).
// Names are kept confidential; the page lists only these categories.
export const PANEL_CATEGORIES: { title: string; description: string }[] = [
  { title: "Retired Judges", description: "Retired Hon'ble Judges of the Supreme Court and High Courts, and retired Learned Judges of the Subordinate Courts." },
  { title: "Designated Senior Advocates", description: "Senior Advocates designated by the Hon'ble Supreme Court and the Hon'ble High Courts." },
  { title: "International Neutrals", description: "Arbitrators, mediators, and conciliators from jurisdictions around the world, for cross-border disputes." },
  { title: "Advocates-on-Record, Supreme Court of India", description: "Advocates entitled to act and file for parties before the Hon'ble Supreme Court of India." },
  { title: "Retired Senior Civil Servants", description: "Retired senior officers of the civil services, for public-sector, regulatory, and administrative disputes." },
  { title: "Retired Senior Armed Forces Officers", description: "Retired senior officers of the Army, Navy, and Air Force." },
  { title: "Lawyers", description: "Advocates of the Supreme Court and High Courts, government counsel, and corporate lawyers." },
  { title: "Chartered Accountants", description: "For financial, accounting, audit, and tax-related disputes." },
  { title: "Company Secretaries", description: "For corporate governance, compliance, and shareholder disputes." },
  { title: "Civil Engineers", description: "For construction, infrastructure, and project disputes." },
  { title: "IT Engineers", description: "For software, technology, and data disputes." },
  { title: "Architects", description: "For design, construction, and property disputes." },
  { title: "Interior Designers", description: "For fit-out, interiors, and workmanship disputes." },
  { title: "Corporate Officials", description: "For commercial, management, and workplace disputes." },
  { title: "Other Specialists", description: "Any other stream of expertise a dispute calls for." },
];

// Why the panel's names are not published, in the client's words (7 Dec 2026).
export const PANEL_CONFIDENTIALITY = {
  title: "Names kept confidential, expertise on record.",
  body: "Our objective is to keep the names of our panel confidential, for fair and unbiased adjudication — while letting our clients see that we have a panel of professionals from several streams, so that every matter is decided by the right expert.",
  requestTitle: "Seeking the list of experts on our panel?",
  requestBody: "Mail us with a valid reason for seeking the list of the professional experts on our panel. We will consider the reason and, if it is reasonable, share the list with you.",
  email: "query@adjudixADR.com",
};

export const IDENTITY_NOTE = {
  title: "Known by merit, not by face.",
  body: "We deliberately do not publish photographs of our arbitrators. Keeping their identities discreet protects the independence of every proceeding — no approach, no pressure, no interference — so that each award rests on the merits alone.",
};

export const MEMBERS: Member[] = [
  // Honorary: the client's fixed numbers (Oct 2026), and since 31 Dec 2026
  // every retired judge, designated Senior Advocate, and retired civil servant
  // or military officer. Everyone else joins as a Fellow or below.
  { name: "Mr. Brijesh Tiwari", credentials: "M.A., LL.B.", tier: "honorary", profession: "lawyers", panel: true, code: "H-001/26" },
  { name: "Mr. Sudeep Bhargava", credentials: "Deputy Advocate General, State of M.P.", tier: "honorary", profession: "lawyers", panel: true, code: "H-003/26" },
  { name: "Mr. Rajwardhan Gawde", credentials: "Government Advocate, State of M.P.", tier: "honorary", profession: "lawyers", panel: true, code: "H-002/26" },
  { name: "Mr. Bhavesh Tiwari", credentials: "B.B.A. LL.B. (Hons.); LL.M. (Constitutional Law); Diploma in Psychology; Certification in Arbitration", tier: "honorary", profession: "lawyers", panel: true, code: "H-004/26" },
  { name: "Mr. Shantanu Sharma", credentials: "Advocate on Record, Supreme Court", tier: "honorary", profession: "lawyers", panel: true, code: "H-005/26" },
  { name: "Mr. Rakesh Singh Bhadoria", credentials: "Member of the State Bar Council of M.P. and President of the Young Advocates Welfare Association", tier: "honorary", profession: "lawyers", panel: true, code: "H-006/26" },
  // Designated Senior Advocates, added by the client on 24 and 31 Dec 2026.
  { name: "Mr. Surya Narayan Singh", credentials: "Senior Advocate designated by the Hon'ble High Court of Himachal Pradesh", tier: "honorary", profession: "lawyers", code: "H-007/26" },
  { name: "Mr. Ajay Bagadia", credentials: "Senior Advocate designated by the Hon'ble High Court of Madhya Pradesh", tier: "honorary", profession: "lawyers", code: "H-008/26" },
  { name: "Mr. Ravindra Singh Chhabra", credentials: "Senior Advocate designated by the Hon'ble High Court of Madhya Pradesh", tier: "honorary", profession: "lawyers", code: "H-009/26" },
  { name: "Mrs. Deeksha Gaur", credentials: "Supreme Court Advocate", tier: "fellow", profession: "lawyers", panel: true },
  { name: "Mr. Pankaj Giri Goswami", credentials: "High Court Advocate", tier: "fellow", profession: "lawyers", panel: true },
  { name: "Mr. Kunjan Mittal", credentials: "High Court Advocate", tier: "fellow", profession: "lawyers", panel: true },
  { name: "Mrs. Nishtha Tiwari", credentials: "Corporate Lawyer", tier: "fellow", profession: "lawyers", panel: true },
  { name: "Mr. Narayan Tiwari", credentials: "High Court Advocate", tier: "fellow", profession: "lawyers", panel: true },
  // Fellows numbered after those already on the register.
  { name: "Mrs. Yogita Goswami", credentials: "Interior Designer", tier: "fellow", profession: "architects", panel: true },
  { name: "Mr. Ankit Sharma", credentials: "Chartered Accountant", tier: "fellow", profession: "ca-cs", panel: true },
  { name: "Mr. Kushagra Goyal", credentials: "Chartered Accountant", tier: "fellow", profession: "ca-cs", panel: true },
  { name: "Mr. Naman Maheshwari", credentials: "Civil Engineer", tier: "fellow", profession: "engineers", panel: true },
  { name: "Mr. Aditya Bagdi", credentials: "I.T. Engineer", tier: "fellow", profession: "engineers", panel: true },
  { name: "Mr. Abhishek Bhandari", credentials: "I.T. Engineer", tier: "fellow", profession: "engineers", panel: true },
  { name: "Mr. Saransh Tiwari", credentials: "I.T. Engineer", tier: "fellow", profession: "engineers", panel: true },
  { name: "Mrs. Mamta Sharma", credentials: "Architect", tier: "fellow", profession: "architects", panel: true },
  // Fellows added by the client on 7 Dec 2026.
  { name: "Mr. Anuj Sharma", credentials: "Corporate Official", tier: "fellow", profession: "corporate", panel: true },
  { name: "Mrs. Diksha Bhatt", credentials: "Corporate Official", tier: "fellow", profession: "corporate", panel: true },
  // Added on 24 Dec 2026. The client's note also names a Ms. Neha Rai
  // (Advocate-on-Record) as not finalised: add only once confirmed.
  { name: "Mr. Arjun Harkauli", credentials: "Advocate-on-Record, Supreme Court of India", tier: "fellow", profession: "lawyers" },
  { name: "Mr. Yugal Kishor Prasad", credentials: "Supreme Court Advocate", tier: "fellow", profession: "lawyers" },
  { name: "Ms. Kavita Sharma", credentials: "High Court Advocate", tier: "associate", profession: "lawyers" },
  { name: "Mr. Abhishek Mantri", credentials: "High Court Advocate", tier: "associate", profession: "lawyers" },
  { name: "Mr. Aditya Bharti", credentials: "High Court Advocate", tier: "associate", profession: "lawyers" },
  { name: "Mr. Sonu Sharma", credentials: "High Court Advocate", tier: "associate", profession: "lawyers" },
  { name: "Mr. Sai Sharma", credentials: "Law Student", tier: "student", profession: "students" },
];

// Directory order follows the client's sheet: Honorary first, then by stars.
export const TIER_ORDER: MembershipTier[] = ["honorary", "fellow", "associate", "affiliate", "student"];

// Year of enrolment in the Register of Members (the "/26" in H-001/26).
const REGISTER_YEAR = "26";

// Membership codes, numbered within each tier in register order (the order
// of the members list). The client fixed H-001 to H-005; the rest follow in sequence.
/**
 * Membership numbers used by more than one member, each with who has it.
 * Compared ignoring case and spaces, so "h-001/26" clashes with "H-001/26".
 */
export function duplicateCodes(members: Member[]): { code: string; names: string[] }[] {
  const byCode = new Map<string, { code: string; names: string[] }>();
  for (const [member, code] of membershipCodes(members)) {
    const key = code.replace(/\s+/g, "").toUpperCase();
    const entry = byCode.get(key) ?? { code, names: [] };
    entry.names.push(member.name || "(no name)");
    byCode.set(key, entry);
  }
  return [...byCode.values()].filter((entry) => entry.names.length > 1);
}

/** Each member's code in the Register of Members, e.g. "H-001/26". */
export function membershipCodes(members: Member[]): Map<Member, string> {
  const codes = new Map<Member, string>();
  for (const tier of TIER_ORDER) {
    members
      .filter((member) => member.tier === tier)
      // A code set by hand wins; the rest keep their place in the sequence,
      // so changing one member's code never renumbers anyone else.
      .forEach((member, index) =>
        codes.set(member, member.code?.trim() || `${TIERS[tier].codePrefix}-${String(index + 1).padStart(3, "0")}/${REGISTER_YEAR}`),
      );
  }
  return codes;
}
