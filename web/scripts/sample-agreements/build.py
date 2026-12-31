"""Pre-drafted sample agreements, as Word documents (client, 7 Dec 2026).

Every agreement carries the Institute's Model Clause 1 — Hybrid Arb-Med-Arb,
its most recommended clause — as the dispute resolution clause. The clause is
read from src/lib/model-clauses.ts, so the agreements always carry the
published wording.

Run from web/:  python scripts/sample-agreements/build.py
Writes public/agreements/<slug>.docx.
"""

import json
import re
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor

WEB = Path(__file__).resolve().parents[2]
OUT = WEB / "public" / "agreements"
CLAUSES_TS = WEB / "src" / "lib" / "model-clauses.ts"

NOTE = (
    "Sample draft by Adjudix Dispute Resolution Institute (www.adjudixADR.com). Complete every "
    "part in square brackets, delete what does not apply, and have the final text checked for your "
    "facts. Stamp duty and registration depend on the law of the State where the document is "
    "executed. This draft is not legal advice; for a document tailored to your matter, use our "
    "Contract & Clause Drafting service. Delete this note before signing."
)


def arb_med_arb():
    """Paragraphs of Model Clause 1, as published on the site."""
    source = CLAUSES_TS.read_text(encoding="utf-8")
    block = source[source.index('slug: "hybrid-arb-med-arb"') : source.index('slug: "hybrid-med-arb"')]
    paras = []
    for m in re.finditer(r'\{ number: "1\.\d+"(?:, lead: ("(?:[^"\\]|\\.)*"))?, text: ("(?:[^"\\]|\\.)*") \}', block):
        lead = json.loads(m.group(1)) if m.group(1) else None
        text = json.loads(m.group(2))
        paras.append(f"{lead} {text}" if lead else text)
    assert len(paras) == 8, f"expected 8 paragraphs of Clause 1, found {len(paras)}"
    return paras


def dispute_clause(word="Agreement"):
    paras = arb_med_arb()
    if word != "Agreement":
        paras = [p.replace("this Agreement", f"this {word}") for p in paras]
    return paras


# Each document: title, opening, parties, recitals, numbered clauses
# (heading, [sub-clauses]), and the signature block.

def rent_agreement():
    return {
        "slug": "rent-agreement",
        "title": "Rent Agreement",
        "subtitle": "(Residential premises, for a period of eleven months)",
        "opening": "This Rent Agreement (this \"Agreement\") is made at [City] on [DD/MM/YYYY]",
        "parties": [
            "[Name of landlord], son/daughter/wife of [name], aged [age] years, residing at [address], holding PAN [PAN] (the \"Landlord\", which expression includes the Landlord's heirs, legal representatives, and assigns)",
            "[Name of tenant], son/daughter/wife of [name], aged [age] years, permanently residing at [address], holding PAN [PAN] (the \"Tenant\", which expression includes the Tenant's heirs and legal representatives)",
        ],
        "recitals": [
            "The Landlord is the absolute owner of the residential premises described in the Schedule below (the \"Premises\").",
            "The Tenant has requested the Landlord to let the Premises to the Tenant for residential use, and the Landlord has agreed, on the terms below.",
        ],
        "clauses": [
            ("Term", [
                "The Landlord lets the Premises to the Tenant for a period of eleven (11) months beginning on [DD/MM/YYYY] and ending on [DD/MM/YYYY].",
                "The term may be renewed by a fresh written agreement on terms then agreed, including any increase in rent of [5]% or as the parties agree.",
            ]),
            ("Rent", [
                "The Tenant shall pay a monthly rent of ₹[amount] (Rupees [amount in words] only) in advance on or before the [5th] day of each English calendar month, by bank transfer to the account the Landlord names in writing.",
                "Rent not paid within [15] days of its due date carries interest at [12]% a year until paid.",
            ]),
            ("Security deposit", [
                "The Tenant has paid the Landlord an interest-free refundable security deposit of ₹[amount] (Rupees [amount in words] only), the receipt of which the Landlord acknowledges.",
                "The Landlord shall refund the deposit when the Tenant hands back vacant possession of the Premises, after deducting only unpaid rent, unpaid charges under this Agreement, and the reasonable cost of repairing damage beyond normal wear and tear, with a written account of any deduction.",
            ]),
            ("Charges and outgoings", [
                "The Tenant shall pay the charges for electricity, water, gas, internet, and other utilities actually consumed during the term, as per the meters and bills.",
                "[The Tenant / The Landlord] shall pay the society maintenance charges of ₹[amount] a month. The Landlord shall pay property tax and all other taxes on the Premises.",
            ]),
            ("Use of the Premises", [
                "The Tenant shall use the Premises only as a private residence for the Tenant and the Tenant's family, and for no commercial or unlawful purpose.",
                "The Tenant shall not sub-let, assign, or part with possession of the Premises or any part of it.",
                "The Tenant shall make no structural change to the Premises without the Landlord's prior written consent, and shall abide by the rules of the housing society or building.",
            ]),
            ("Repairs and maintenance", [
                "The Tenant shall keep the Premises and the fittings listed in the Schedule clean and in good condition, and shall carry out minor day-to-day repairs at the Tenant's cost.",
                "The Landlord shall carry out major and structural repairs, including to wiring, plumbing, and seepage, within a reasonable time of being told of them.",
            ]),
            ("Inspection", [
                "The Landlord or the Landlord's agent may inspect the Premises at a reasonable hour, with at least twenty-four hours' prior notice to the Tenant.",
            ]),
            ("Lock-in and termination", [
                "Neither party shall end this Agreement during the first [3] months (the lock-in period), save for a breach by the other party.",
                "After the lock-in period, either party may end this Agreement by giving the other [one month's] written notice.",
                "If the Tenant fails to pay rent for two consecutive months, or commits any other material breach which is not remedied within fifteen days of written notice, the Landlord may end this Agreement by written notice.",
            ]),
            ("Handing back possession", [
                "On the expiry or earlier termination of this Agreement, the Tenant shall hand back vacant and peaceful possession of the Premises, with all keys and the fittings listed in the Schedule, in the condition in which they were let, subject to normal wear and tear.",
            ]),
            ("Police verification, stamp duty, and registration", [
                "The Tenant shall provide the documents required for police verification of the tenancy, and the Landlord shall submit them to the local police station as the law requires.",
                "This Agreement shall be stamped as required by the Stamp Act in force in [State]. The stamp duty and any registration charges shall be borne by [the Tenant / both parties equally].",
            ]),
        ],
        "word": "Agreement",
        "schedule": [
            "SCHEDULE — THE PREMISES",
            "All that [flat / house / floor] bearing number [number], [building / society name], [street], [locality], [City] – [PIN], admeasuring about [area] sq. ft. [carpet / built-up], with [number] bedrooms, [car parking space number], together with the following fittings: [list of fans, lights, geysers, furniture, appliances, and meter numbers].",
        ],
        "signatories": ["LANDLORD", "TENANT"],
    }


def partnership_deed():
    return {
        "slug": "partnership-deed",
        "title": "Partnership Deed",
        "subtitle": "(under the Indian Partnership Act, 1932)",
        "opening": "This Deed of Partnership (this \"Deed\") is made at [City] on [DD/MM/YYYY]",
        "parties": [
            "[Name of first partner], son/daughter/wife of [name], aged [age] years, residing at [address], holding PAN [PAN] (the \"First Partner\")",
            "[Name of second partner], son/daughter/wife of [name], aged [age] years, residing at [address], holding PAN [PAN] (the \"Second Partner\")",
        ],
        "parties_note": "(together, the \"Partners\", which expression includes each Partner's heirs, legal representatives, and permitted assigns)",
        "recitals": [
            "The Partners have agreed to carry on business in partnership on the terms below, and wish to record those terms in writing.",
        ],
        "clauses": [
            ("Name and business", [
                "The partnership shall carry on business under the name and style of [Firm name] (the \"Firm\").",
                "The business of the Firm shall be [describe the business], and such other lawful business as the Partners may agree in writing.",
            ]),
            ("Place of business", [
                "The principal place of business of the Firm shall be at [address], or at any other place the Partners agree. The Firm may open branches elsewhere.",
            ]),
            ("Commencement and duration", [
                "The partnership is deemed to have commenced on [DD/MM/YYYY] and shall be a partnership at will.",
            ]),
            ("Capital", [
                "The initial capital of the Firm shall be ₹[amount], contributed by the Partners as follows: First Partner ₹[amount]; Second Partner ₹[amount].",
                "Further capital, when needed, shall be contributed in the proportion the Partners agree. Each Partner's capital account shall be credited with that Partner's contribution.",
            ]),
            ("Profits and losses", [
                "The net profits and losses of the Firm, after interest on capital and partners' remuneration under this Deed, shall be shared as follows: First Partner [50]%; Second Partner [50]%.",
            ]),
            ("Interest on capital and remuneration", [
                "Each Partner shall be entitled to simple interest on the balance in that Partner's capital account at [12]% a year, or such lower rate as the Partners agree, but not exceeding the rate allowed as a deduction under the Income-tax Act, 1961.",
                "The working partners, namely [names], shall be entitled to remuneration as the Partners decide from time to time, within the limits allowed as a deduction under the Income-tax Act, 1961.",
            ]),
            ("Bank accounts", [
                "The Firm's bank accounts shall be opened in the name of the Firm and operated by [any one Partner / any two Partners jointly], as the Partners decide.",
            ]),
            ("Books of account", [
                "Proper books of account shall be kept at the principal place of business, and every Partner may inspect and copy them. The accounts shall be closed on 31 March each year, and a profit and loss account and balance sheet shall be prepared and signed by all Partners.",
            ]),
            ("Duties of the Partners", [
                "Each Partner shall be just and faithful to the others, devote such time and attention to the business as it requires, and render true accounts and full information of all things affecting the Firm.",
                "No Partner shall, without the written consent of the others, (a) carry on any business competing with the Firm; (b) stand surety or guarantor in the name of the Firm; (c) lend the Firm's money or give credit to any person the Partners have forbidden; or (d) assign or charge that Partner's share in the Firm.",
            ]),
            ("Admission and retirement", [
                "A new partner may be admitted with the written consent of all the Partners.",
                "A Partner may retire by giving the others at least [three months'] written notice. The retiring Partner shall be paid the balance in that Partner's capital and current accounts, as shown in accounts drawn up to the date of retirement, within [six months] of that date.",
            ]),
            ("Death or insolvency of a Partner", [
                "The death, retirement, or insolvency of a Partner shall not dissolve the Firm. The remaining Partners may carry on the business, and may admit a legal heir of a deceased Partner as a partner by agreement. The legal representatives of the deceased Partner shall be paid the deceased's share as provided for a retiring Partner.",
            ]),
            ("Dissolution", [
                "On dissolution, the assets of the Firm shall be realised, the debts and liabilities paid, and the balance divided among the Partners in accordance with the Indian Partnership Act, 1932.",
            ]),
            ("Registration and general", [
                "The Partners shall have the Firm registered with the Registrar of Firms, [State], under the Indian Partnership Act, 1932.",
                "Matters not provided for in this Deed shall be governed by the Indian Partnership Act, 1932. This Deed may be amended only by a written supplementary deed signed by all the Partners.",
            ]),
        ],
        "word": "Deed",
        "signatories": ["FIRST PARTNER", "SECOND PARTNER"],
    }


def service_agreement():
    return {
        "slug": "service-agreement",
        "title": "Service Agreement",
        "subtitle": "",
        "opening": "This Service Agreement (this \"Agreement\") is made at [City] on [DD/MM/YYYY]",
        "parties": [
            "[Client name], a [company / LLP / firm / individual] having its [registered office / address] at [address] (the \"Client\")",
            "[Service provider name], a [company / LLP / firm / individual] having its [registered office / address] at [address] (the \"Service Provider\")",
        ],
        "recitals": [
            "The Client wishes to engage the Service Provider to provide the services described in Schedule 1 (the \"Services\"), and the Service Provider has agreed, on the terms below.",
        ],
        "clauses": [
            ("Services", [
                "The Service Provider shall provide the Services with reasonable skill, care, and diligence, in line with good industry practice and the timelines in Schedule 1.",
                "Any change to the Services shall be agreed in writing, with any change in fees and timelines.",
            ]),
            ("Term", [
                "This Agreement begins on [DD/MM/YYYY] and continues for [period], unless ended earlier under this Agreement.",
            ]),
            ("Fees and payment", [
                "The Client shall pay the fees set out in Schedule 2, plus GST as applicable, within [30] days of receiving a valid tax invoice.",
                "The Client may deduct tax at source as the law requires and shall issue the corresponding certificate.",
            ]),
            ("Client's obligations", [
                "The Client shall give the Service Provider the information, access, and cooperation reasonably needed to provide the Services.",
            ]),
            ("Intellectual property", [
                "Everything created by the Service Provider specifically for the Client under this Agreement shall belong to the Client on payment of the fees for it. Each party keeps its pre-existing intellectual property.",
            ]),
            ("Confidentiality", [
                "Each party shall keep confidential all information of the other party received under this Agreement, and use it only to perform this Agreement. This obligation survives for [three] years after this Agreement ends.",
            ]),
            ("Liability", [
                "Neither party is liable for any indirect or consequential loss. Save for breach of confidentiality or fraud, each party's total liability under this Agreement is limited to the fees paid or payable in the [twelve] months before the claim arose.",
            ]),
            ("Termination", [
                "Either party may end this Agreement by giving [30] days' written notice.",
                "Either party may end this Agreement at once by written notice if the other commits a material breach that is not remedied within [15] days of written notice, or becomes insolvent.",
                "On termination, the Client shall pay for the Services performed up to the date of termination.",
            ]),
            ("General", [
                "The Service Provider is an independent contractor, and nothing in this Agreement creates employment, partnership, or agency.",
                "Neither party may assign this Agreement without the other's written consent. This Agreement is the entire agreement between the parties on its subject and may be amended only in writing signed by both.",
            ]),
        ],
        "word": "Agreement",
        "schedule": [
            "SCHEDULE 1 — THE SERVICES AND TIMELINES",
            "[Describe the services, deliverables, service levels, and timelines.]",
            "SCHEDULE 2 — FEES",
            "[Set out the fees, milestones, and any reimbursable expenses.]",
        ],
        "signatories": ["CLIENT", "SERVICE PROVIDER"],
    }


def nda():
    return {
        "slug": "non-disclosure-agreement",
        "title": "Mutual Non-Disclosure Agreement",
        "subtitle": "",
        "opening": "This Mutual Non-Disclosure Agreement (this \"Agreement\") is made at [City] on [DD/MM/YYYY]",
        "parties": [
            "[First party name], having its [registered office / address] at [address] (the \"First Party\")",
            "[Second party name], having its [registered office / address] at [address] (the \"Second Party\")",
        ],
        "recitals": [
            "The parties wish to exchange confidential information to evaluate [describe the proposed transaction or relationship] (the \"Purpose\"), and agree to protect it on the terms below.",
        ],
        "clauses": [
            ("Confidential Information", [
                "\"Confidential Information\" means all information, in any form, disclosed by one party (the \"Discloser\") to the other (the \"Recipient\") in connection with the Purpose, which is marked confidential or would reasonably be understood to be confidential.",
                "Confidential Information does not include information that (a) is or becomes public other than through the Recipient's breach; (b) the Recipient already lawfully had without restriction; (c) the Recipient lawfully receives from a third party without restriction; or (d) the Recipient develops independently.",
            ]),
            ("Obligations", [
                "The Recipient shall use the Confidential Information only for the Purpose, keep it confidential with at least the care it uses for its own confidential information (and not less than reasonable care), and disclose it only to its employees and advisers who need to know it for the Purpose and are bound by similar duties of confidence.",
                "The Recipient may disclose Confidential Information where required by law or by a court or regulator, after giving the Discloser prompt notice where lawful.",
            ]),
            ("Return of information", [
                "On the Discloser's written request, the Recipient shall return or destroy the Confidential Information, save for copies it must keep by law.",
            ]),
            ("No licence or obligation", [
                "All Confidential Information remains the property of the Discloser. This Agreement grants no licence and does not oblige either party to enter into any further transaction.",
            ]),
            ("Term", [
                "This Agreement applies to information disclosed within [two] years of its date, and the obligations in it survive for [three] years after the last disclosure.",
            ]),
            ("Remedies", [
                "Each party acknowledges that damages may not be an adequate remedy for breach, and that the Discloser may seek interim relief, including under the dispute resolution clause below, in addition to any other remedy.",
            ]),
        ],
        "word": "Agreement",
        "signatories": ["FIRST PARTY", "SECOND PARTY"],
    }


def supply_agreement():
    return {
        "slug": "sale-of-goods-agreement",
        "title": "Sale and Supply of Goods Agreement",
        "subtitle": "(under the Sale of Goods Act, 1930)",
        "opening": "This Sale and Supply of Goods Agreement (this \"Agreement\") is made at [City] on [DD/MM/YYYY]",
        "parties": [
            "[Seller name], having its [registered office / address] at [address], GSTIN [GSTIN] (the \"Seller\")",
            "[Buyer name], having its [registered office / address] at [address], GSTIN [GSTIN] (the \"Buyer\")",
        ],
        "recitals": [
            "The Seller has agreed to sell, and the Buyer to buy, the goods described in the Schedule (the \"Goods\"), on the terms below.",
        ],
        "clauses": [
            ("Orders", [
                "The Buyer shall place orders for the Goods in writing, stating quantity and delivery date. An order binds the parties once the Seller accepts it in writing.",
            ]),
            ("Price and payment", [
                "The price of the Goods is as set out in the Schedule, exclusive of GST, which the Buyer shall pay as applicable.",
                "The Buyer shall pay each invoice within [30] days of delivery. Amounts unpaid when due carry interest at [18]% a year until paid.",
            ]),
            ("Delivery", [
                "The Seller shall deliver the Goods to [delivery address] on the agreed date, [ex-works / freight paid to destination].",
            ]),
            ("Property and risk", [
                "Risk in the Goods passes to the Buyer on delivery. Property in the Goods passes to the Buyer on [delivery / full payment of their price].",
            ]),
            ("Quality and inspection", [
                "The Seller warrants that the Goods conform to the description and specifications in the Schedule, are of merchantable quality, and are free from defects in material and workmanship for [12] months from delivery.",
                "The Buyer shall inspect the Goods within [7] days of delivery and notify the Seller in writing of any shortage or defect. The Seller shall replace or repair defective Goods, or refund their price, at its option.",
            ]),
            ("Liability", [
                "Neither party is liable for any indirect or consequential loss. The Seller's total liability for any order is limited to the price of that order.",
            ]),
            ("Force majeure", [
                "Neither party is liable for delay or failure caused by events beyond its reasonable control, including natural disasters, epidemic, war, or government action, provided it notifies the other promptly and resumes performance as soon as possible.",
            ]),
            ("Term and termination", [
                "This Agreement continues for [period] from its date. Either party may end it by [60] days' written notice, or at once for a material breach not remedied within [15] days of written notice. Orders already accepted shall be completed unless the parties agree otherwise.",
            ]),
            ("General", [
                "Matters not provided for in this Agreement are governed by the Sale of Goods Act, 1930. This Agreement may be amended only in writing signed by both parties.",
            ]),
        ],
        "word": "Agreement",
        "schedule": [
            "SCHEDULE — THE GOODS",
            "[Description, specifications, unit price, minimum order quantity, and packaging of the Goods.]",
        ],
        "signatories": ["SELLER", "BUYER"],
    }


DOCUMENTS = [rent_agreement, partnership_deed, service_agreement, nda, supply_agreement]


def write(doc):
    d = Document()
    normal = d.styles["Normal"]
    normal.font.name = "Georgia"
    normal.font.size = Pt(11)

    def para(text, bold=False, italic=False, center=False, size=None, color=None):
        p = d.add_paragraph()
        run = p.add_run(text)
        run.bold, run.italic = bold, italic
        if size:
            run.font.size = Pt(size)
        if color:
            run.font.color.rgb = RGBColor(*color)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER if center else WD_ALIGN_PARAGRAPH.JUSTIFY
        return p

    para(NOTE, italic=True, size=9, color=(110, 110, 110))
    para(doc["title"].upper(), bold=True, center=True, size=16)
    if doc.get("subtitle"):
        para(doc["subtitle"], italic=True, center=True)
    para(f"{doc['opening']} BETWEEN:")
    for i, party in enumerate(doc["parties"]):
        para(f"({i + 1}) {party}{';' if i < len(doc['parties']) - 1 else '.'}")
        if i < len(doc["parties"]) - 1 and "parties_note" not in doc:
            para("AND", center=True)
    if "parties_note" in doc:
        para(doc["parties_note"])
    para("WHEREAS:", bold=True)
    for i, recital in enumerate(doc["recitals"]):
        para(f"({chr(65 + i)}) {recital}")
    para(f"NOW THIS {doc['word'].upper()} WITNESSES as follows:", bold=True)

    clauses = list(doc["clauses"]) + [("Dispute resolution — Hybrid Arb-Med-Arb", dispute_clause(doc["word"]))]
    for n, (heading, subs) in enumerate(clauses, 1):
        para(f"{n}. {heading}", bold=True)
        for k, text in enumerate(subs, 1):
            para(f"{n}.{k} {text}" if len(subs) > 1 else text)

    for line in doc.get("schedule", []):
        para(line, bold=line.isupper() or line.startswith("SCHEDULE"))

    para(f"IN WITNESS WHEREOF the parties have signed this {doc['word']} on the date and at the place first written above.")
    for who in doc["signatories"]:
        # Left, not justified: Word stretches a justified line that ends in a break.
        para(f"\n_____________________________\n{who}\nName: [name]\nSignature and date").alignment = WD_ALIGN_PARAGRAPH.LEFT
    para("WITNESSES:", bold=True)
    para("1. Name, address, and signature: _____________________________")
    para("2. Name, address, and signature: _____________________________")

    OUT.mkdir(parents=True, exist_ok=True)
    target = OUT / f"{doc['slug']}.docx"
    d.core_properties.title = doc["title"]
    d.core_properties.author = "Adjudix Dispute Resolution Institute"
    d.save(target)
    return target


def write_handbook():
    """The Handbook for Panel Neutrals, from the JSON the site page reads."""
    hb = json.loads((WEB / "src" / "lib" / "neutrals-handbook.json").read_text(encoding="utf-8"))
    d = Document()
    d.styles["Normal"].font.name = "Georgia"
    d.styles["Normal"].font.size = Pt(11)

    def para(text, bold=False, italic=False, center=False, size=None, style=None):
        p = d.add_paragraph(style=style)
        run = p.add_run(text)
        run.bold, run.italic = bold, italic
        if size:
            run.font.size = Pt(size)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER if center else WD_ALIGN_PARAGRAPH.JUSTIFY
        return p

    para("ADJUDIX DISPUTE RESOLUTION INSTITUTE", center=True, size=10)
    para(hb["title"].upper(), bold=True, center=True, size=18)
    para(hb["status"], italic=True, center=True)
    para(hb["intro"])
    for i, section in enumerate(hb["sections"], 1):
        para(f"{i}. {section['title']}", bold=True, size=13)
        for point in section["points"]:
            para(point, style="List Bullet")
    target = WEB / "public" / "handbooks" / "handbook-for-panel-neutrals.docx"
    target.parent.mkdir(parents=True, exist_ok=True)
    d.core_properties.title = hb["title"]
    d.core_properties.author = "Adjudix Dispute Resolution Institute"
    d.save(target)
    return target


if __name__ == "__main__":
    for make in DOCUMENTS:
        print("wrote", write(make()).relative_to(WEB))
    print("wrote", write_handbook().relative_to(WEB))
