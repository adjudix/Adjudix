// Pre-drafted sample agreements (client, 7 Dec 2026), each in Word format
// and each carrying Model Clause 1 — Hybrid Arb-Med-Arb — as its dispute
// resolution clause. The files are built by scripts/sample-agreements/build.py
// into public/agreements/.

export interface SampleAgreement {
  slug: string;
  title: string;
  description: string;
  /** Statute the draft follows, shown under the title. */
  law?: string;
}

export const SAMPLE_AGREEMENTS: SampleAgreement[] = [
  {
    slug: "rent-agreement",
    title: "Rent Agreement",
    law: "Residential, eleven months",
    description: "Letting a home: term, rent, security deposit, charges, repairs, lock-in, notice, and handing back possession.",
  },
  {
    slug: "partnership-deed",
    title: "Partnership Deed",
    law: "Indian Partnership Act, 1932",
    description: "Starting a firm: capital, profit sharing, interest and remuneration, bank accounts, admission, retirement, and dissolution.",
  },
  {
    slug: "service-agreement",
    title: "Service Agreement",
    description: "Engaging a service provider: scope, fees, intellectual property, confidentiality, liability, and termination.",
  },
  {
    slug: "non-disclosure-agreement",
    title: "Mutual Non-Disclosure Agreement",
    description: "Sharing confidential information to explore a deal, with obligations running both ways.",
  },
  {
    slug: "sale-of-goods-agreement",
    title: "Sale and Supply of Goods Agreement",
    law: "Sale of Goods Act, 1930",
    description: "Buying and selling goods: orders, price, delivery, property and risk, quality, and inspection.",
  },
];

export const agreementHref = (slug: string) => `/agreements/${slug}.docx`;
