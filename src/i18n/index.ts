import { en, es, type Locale, type PortfolioContent } from "../data/portfolio";

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";

const content: Record<Locale, PortfolioContent> = { en, es };

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "es";
}

export function getContent(locale: Locale): PortfolioContent {
  return content[locale];
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function localizedPath(locale: Locale, hash?: string): string {
  const base = locale === "en" ? "/" : "/es/";
  if (!hash) return base;
  const cleanHash = hash.startsWith("#") ? hash : `#${hash}`;
  return `${base}${cleanHash}`;
}

export function alternatePath(locale: Locale, hash?: string): string {
  return localizedPath(alternateLocale(locale), hash);
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export function cvPath(locale: Locale): string {
  return getContent(locale).contact.cv.href;
}

export function detectLocale(
  storedLocale: string | null,
  browserLanguages: readonly string[],
): Locale {
  if (isLocale(storedLocale)) return storedLocale;
  const prefersSpanish = browserLanguages.some((language) =>
    /^es(-|$)/i.test(language),
  );
  return prefersSpanish ? "es" : defaultLocale;
}

export function pageUrl(locale: Locale, site: URL | undefined): string {
  const path = localizedPath(locale);
  return site ? new URL(path, site).toString() : path;
}
