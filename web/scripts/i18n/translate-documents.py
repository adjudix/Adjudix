"""Writes every download in every language, from the compiled dictionaries.

  public/agreements/<lang>/*.docx, public/handbooks/<lang>/*.docx
  public/code/<lang>/*.pdf

The English files stay where they are; next.config.ts serves the visitor's
language at the same address. Run from web/ after rebuilding a download or
changing a translation (`npm run i18n:compile` first):

  python scripts/i18n/translate-documents.py [lang ...]

Fails if any text in a download has no translation. The Code is read from
src/lib/code, the published text, never from the drafts.
"""
import importlib.util
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

WEB = Path(__file__).resolve().parents[2]
LANGS = ["fr", "de", "es", "ar", "hi", "zh", "ja", "ru", "pt"]
YEARS = [2018, 2021, 2026]
LETTER = re.compile(r"[^\W\d_]")
NUMBER = re.compile(r"\d+(?:[.,:/]\d+)*")  # as in src/lib/i18n/segment.ts
TAG = re.compile(r"</?\d+>")

# Word: fonts for the scripts Georgia doesn't have. PDF: the same in CSS.
EAST_ASIA = {"zh": ("SimSun", "zh-CN"), "ja": ("Yu Mincho", "ja-JP")}
COMPLEX = {"ar": ("Times New Roman", "ar-SA"), "hi": ("Nirmala UI", "hi-IN")}
CSS = {
    "ar": "body{font-family:'Times New Roman',serif;font-size:12pt} body *{letter-spacing:0!important} "
    "ol.sub{padding-left:0;padding-right:26pt} ol.sub li::before{left:auto;right:-26pt} .defs p{margin:3pt 22pt 3pt 0} "
    ".toc .chap{margin:3pt 10pt 1pt 0} .toc .sec{margin:0 20pt 0 0}",
    "hi": "body{font-family:Georgia,'Nirmala UI',sans-serif} body *{letter-spacing:0!important}",
    # SimSun has no bold, and neither script slants.
    "zh": "body{font-family:Georgia,'SimSun','Microsoft YaHei',serif} h1,h2,h4,b,.toc .part{font-family:Georgia,'Microsoft YaHei',sans-serif} *{font-style:normal!important}",
    "ja": "body{font-family:Georgia,'Yu Mincho','Yu Gothic',serif} *{font-style:normal!important}",
}


class Dictionary:
    def __init__(self, lang):
        self.lang = lang
        self.map = json.loads((WEB / "public/i18n" / f"{lang}.json").read_text(encoding="utf-8"))
        # On the site a sentence can hold links and bold text (<1>…</1>); here it is plain.
        self.plain = {self.bare(key): value for key, value in self.map.items()}
        self.missing = {}

    @staticmethod
    def bare(key):
        return re.sub(r"\s", "", TAG.sub("", key))

    def __call__(self, text):
        numbers = []

        def slot(match):
            numbers.append(match[0])
            return "{%d}" % (len(numbers) - 1)

        key = NUMBER.sub(slot, re.sub(r"\s+", " ", text).strip())
        if not LETTER.search(key):
            return text
        value = self.map.get(key, self.plain.get(self.bare(key)))
        if value is None:
            self.missing[key] = None
            return text
        return re.sub(r"\{(\d+)\}", lambda m: numbers[int(m[1])], TAG.sub("", value))

    def chapter(self, number, title):
        """The site shows a chapter as "<1>Chapter IV</1>Title", one string."""
        value = self.map.get(f"<1>Chapter {number}</1>{title}")
        match = value and re.fullmatch(r"\s*<1>(.*?)</1>(.*)", value)
        if not match:
            self.missing[f"<1>Chapter {number}</1>{title}"] = None
            return f"Chapter {number}", title
        return match[1].strip(), match[2].strip()


# ---------------------------------------------------------------- Word

SIGNATURE = re.compile(r"(_{5,}) (.+?) (\S+\s?[:：]\s?\[[^\]]+\]) (.+)")


def set_script(paragraph, lang):
    """The font, language and direction Word needs for the script."""
    for run in paragraph.runs:
        if run.italic and lang in ("ar", "zh", "ja"):  # scripts without italics
            run.italic = None
        props = run._r.get_or_add_rPr()
        fonts = props.get_or_add_rFonts()
        tag = OxmlElement("w:lang")
        if lang in EAST_ASIA:
            font, code = EAST_ASIA[lang]
            fonts.set(qn("w:eastAsia"), font)
            tag.set(qn("w:eastAsia"), code)
        elif lang in COMPLEX:
            font, code = COMPLEX[lang]
            fonts.set(qn("w:cs"), font)
            # Complex scripts take their own bold and size settings, in this order.
            size = props.find(qn("w:sz"))
            half_points = size.get(qn("w:val")) if size is not None else "22"
            for old in props.findall(qn("w:szCs")) + props.findall(qn("w:bCs")):
                props.remove(old)
            if run.bold:
                bold = OxmlElement("w:bCs")
                props.find(qn("w:b")).addnext(bold)
            size_cs = OxmlElement("w:szCs")
            size_cs.set(qn("w:val"), half_points)
            if size is not None:
                size.addnext(size_cs)
            else:
                props.append(size_cs)
            if lang == "ar":
                props.append(OxmlElement("w:rtl"))
            tag.set(qn("w:bidi"), code)
        else:
            tag.set(qn("w:val"), lang)
        props.append(tag)
    if lang == "ar":
        paragraph._p.get_or_add_pPr().insert_element_before(
            OxmlElement("w:bidi"), "w:adjustRightInd", "w:snapToGrid", "w:spacing", "w:ind", "w:contextualSpacing",
            "w:mirrorIndents", "w:suppressOverlap", "w:jc", "w:textDirection", "w:textAlignment", "w:rPr",
        )


def translate_docx(source, target, t):
    document = Document(source)
    cells = [p for table in document.tables for row in table.rows for cell in row.cells for p in cell.paragraphs]
    for paragraph in [*document.paragraphs, *cells]:
        if not LETTER.search(paragraph.text):
            continue
        text = t(paragraph.text)
        signature = SIGNATURE.fullmatch(text)
        if "\n" in paragraph.text and signature:
            text = "\n" + "\n".join(signature.groups())
        # One run in, one run out: scripts/sample-agreements/build.py writes a single run each.
        assert len(paragraph.runs) == 1, paragraph.text
        paragraph.runs[0].text = text
        set_script(paragraph, t.lang)
    document.core_properties.title = t(document.core_properties.title)
    document.core_properties.language = t.lang
    target.parent.mkdir(parents=True, exist_ok=True)
    document.save(target)


# ---------------------------------------------------------------- Code PDFs


def code_builder():
    spec = importlib.util.spec_from_file_location("code_build", WEB / "scripts/adjudix-code/build.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def code_html(code, t, build):
    esc, roman = build.esc, build.roman
    title = t(code["title"])
    direction = "rtl" if t.lang == "ar" else "ltr"
    out = [
        f"<!doctype html><html lang='{t.lang}' dir='{direction}'><head><meta charset='utf-8'><title>{esc(title)}</title>"
        f"<style>{build.CSS}{CSS.get(t.lang, '')}</style></head><body>",
        f"<section class='cover'><div class='inst'>{esc(t('Adjudix Dispute Resolution Institute'))}</div><h1>{esc(title)}</h1>"
        f"<div class='force'>{esc(t('In force from 1 January %d' % code['year']))}</div><div class='note'>{esc(t(code['note']))}</div>"
        f"<div class='note'>{esc(t('This translation is provided for convenience. If it differs from the English text, the English text applies.'))}</div></section>",
        f"<section class='toc'><h2>{esc(t('Arrangement of Parts, Chapters, and Sections'))}</h2>"
        f"<div class='part'>{esc(t('Preamble and Moral Principles'))}</div>",
    ]
    for part in code["parts"]:
        out.append(f"<div class='part'>{esc(t('Part ' + part['no']))} — {esc(t(part['title']))}</div>")
        for chapter in part["chapters"]:
            number, name = t.chapter(chapter["no"], chapter["title"])
            out.append(f"<div class='chap'>{esc(number)} — {esc(name)}</div>")
            out += [f"<div class='sec'>{s['no']}. {esc(t(s['title']))}</div>" for s in chapter["sections"]]
    out.append(f"</section><section class='preamble'><h2>{esc(t('Preamble'))}</h2>")
    out += [f"<p>{esc(t(p))}</p>" for p in code["intro"]]
    out.append(f"<h3>{esc(t('Moral Principles'))}</h3>")
    for i, principle in enumerate(code["principles"], 1):
        out.append(f"<div class='principle'><b>{roman(i)}. {esc(t(principle['title']))}</b>{esc(t(principle['body']))}</div>")
    out.append(f"<p><i>{esc(t(code['close']))}</i></p></section>")
    for part in code["parts"]:
        out.append(f"<section class='part-block'><h2>{esc(t('Part ' + part['no']))}</h2><h3>{esc(t(part['title']))}</h3>")
        for chapter in part["chapters"]:
            number, name = t.chapter(chapter["no"], chapter["title"])
            out.append(f"<h2 style='font-size:11pt'>{esc(number)}</h2><h3>{esc(name)}</h3>")
            for section in chapter["sections"]:
                out.append(f"<h4>{section['no']}. {esc(t(section['title']))}</h4>")
                if section.get("definitions"):
                    out.append(f"<p>{esc(t('In this Code, unless the context otherwise requires —'))}</p><div class='defs'>")
                    for k, definition in enumerate(section["definitions"]):
                        term = t(f"“{definition['term']}”")
                        out.append(f"<p><bdi>({chr(97 + k)})</bdi> {esc(term)} {esc(t(definition['text']))}</p>")
                    out.append(f"</div><p>{esc(t(code['closingNote']))}</p>")
                elif len(section["body"]) == 1:
                    out.append(f"<p style='text-align:justify'>{esc(t(section['body'][0]))}</p>")
                else:
                    out.append("<ol class='sub'>" + "".join(f"<li>{esc(t(text))}</li>" for text in section["body"]) + "</ol>")
        out.append("</section>")
    out.append(f"<div class='end'>{esc(t('— End of ' + code['title'] + ' —'))}</div></body></html>")
    return "\n".join(out)


def main():
    langs = sys.argv[1:] or LANGS
    build = code_builder()
    missing = {}

    def write(lang):
        t = Dictionary(lang)
        for folder in ("agreements", "handbooks"):
            for source in sorted((WEB / "public" / folder).glob("*.docx")):
                translate_docx(source, WEB / "public" / folder / lang / source.name, t)
        for year in YEARS:
            code = json.loads((WEB / f"src/lib/code/code-{year}.json").read_text(encoding="utf-8"))
            target = WEB / "public/code" / lang / f"adjudix-code-of-adr-procedure-{year}.pdf"
            target.parent.mkdir(parents=True, exist_ok=True)
            build.to_pdf(code_html(code, t, build), target)
        print(lang, "done,", len(t.missing), "missing")
        if t.missing:
            missing[lang] = list(t.missing)

    with ThreadPoolExecutor(3) as pool:
        list(pool.map(write, langs))
    if missing:
        sys.exit("No translation for:\n" + json.dumps(missing, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
