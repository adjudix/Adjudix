import { cn } from "@/lib/utils";

// Downloads arrive in the visitor's language (next.config.ts). This link to
// the English original shows only when the site is in another language.
export function EnglishVersion({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={`${href}?lang=en`}
      download
      className={cn("hidden font-body text-sm font-medium hover:underline [html[data-locale]:not([data-locale=en])_&]:inline-block", className)}
    >
      English version
    </a>
  );
}
