"""Collects the text of the downloads (the Word files, and the parts of the
Code PDFs that no page shows) into
src/i18n/document-strings.json, which `npm run i18n:extract` adds to the
strings to translate. Run from web/ after rebuilding a download."""
import json
import re
from pathlib import Path

from docx import Document

WEB = Path(__file__).resolve().parents[2]
texts = {}
for folder in ("agreements", "handbooks"):
    for file in sorted((WEB / "public" / folder).glob("*.docx")):
        document = Document(file)
        cells = [p for t in document.tables for r in t.rows for c in r.cells for p in c.paragraphs]
        for paragraph in [*document.paragraphs, *cells]:
            text = re.sub(r"\s+", " ", paragraph.text).strip()
            if re.search(r"[^\W\d_]", text):
                texts[text] = None
# The rest of the Code's text is on its reader page.
for code in sorted((WEB / "src/lib/code").glob("code-*.json")):
    texts[json.loads(code.read_text(encoding="utf-8"))["note"]] = None
for text in (
    "In force from 1 January 2026",
    "Arrangement of Parts, Chapters, and Sections",
    "Preamble and Moral Principles",
    "This translation is provided for convenience. If it differs from the English text, the English text applies.",
):
    texts[text] = None
(WEB / "src/i18n/document-strings.json").write_text(json.dumps(list(texts), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(texts), "strings,", sum(len(t.split()) for t in texts), "words")
