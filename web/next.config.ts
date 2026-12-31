import type { NextConfig } from "next";
import { LOCALES } from "./src/lib/i18n/locales";

const nextConfig: NextConfig = {
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  // Every download has a copy per language (scripts/i18n/translate-documents.py)
  // in a folder named after it. The address stays the same, so links typed in
  // the console work too; ?lang=en asks for the English original.
  rewrites() {
    return {
      beforeFiles: [
        {
          source: "/:folder(agreements|handbooks|code)/:file([^/]+\\.(?:docx|pdf))",
          has: [{ type: "cookie", key: "adx-lang", value: `(?<adxLang>${LOCALES.map((locale) => locale.code).join("|")})` }],
          missing: [{ type: "query", key: "lang", value: "en" }],
          destination: "/:folder/:adxLang/:file",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  redirects() {
    return [
      // "Specialized Panels" was renamed "Practice Areas"; keep old links working.
      {
        source: "/dispute-resolution/panels/:slug*",
        destination: "/dispute-resolution/practice-areas/:slug*",
        permanent: true,
      },
      // Short link; browsers carry the tab over (/fees#arb-med-arb).
      { source: "/fees", destination: "/dispute-resolution/fees", permanent: false },
    ];
  },
};

export default nextConfig;
