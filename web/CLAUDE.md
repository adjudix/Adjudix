@AGENTS.md

# Translations

Every text on the site, new or changed, on pages and in downloadable files, ships in all nine languages (fr, de, es, ar, hi, zh, ja, ru, pt) in the same piece of work. After any text change: `npx next build`, `npm run i18n:extract` (with `I18N_SERVER` set), translate what is missing following `src/i18n/TRANSLATING.md`, `npm run i18n:compile`. `npm run i18n:status` must report nothing missing.

Downloads: after changing an agreement, the handbook, the Code or a translation, run `python scripts/i18n/documents.py` before the extract and `python scripts/i18n/translate-documents.py` after the compile. It writes `public/{agreements,handbooks,code}/<lang>/`; `next.config.ts` serves the visitor's language at the English address, and `?lang=en` gives the original.
