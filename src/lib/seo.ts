import type { Metadata } from "next";
import { site, type Locale } from "./config";
import { locales } from "./i18n";

// Adresse publique du site. Avec un nom de domaine : NEXT_PUBLIC_SITE_URL=https://florawigs.co.il au build.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dak302.github.io/site-perruques").replace(/\/$/, "");

const ogLocale: Record<Locale, string> = { he: "he_IL", fr: "fr_FR", en: "en_US" };
export const pageUrl = (l: Locale, path = "") => `${SITE_URL}/${l}/${path}`;

// Titre, description, adresse de référence, liens entre langues et aperçu de partage (WhatsApp, réseaux).
export function pageMeta(locale: Locale, path: string, title: string | null, description: string): Metadata {
  const url = pageUrl(locale, path);
  const full = title ? `${title} · ${site.brand[locale]}` : site.brand[locale];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, pageUrl(l, path)])), "x-default": pageUrl("he", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.brand[locale],
      title: full,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: `${SITE_URL}/og/og-${locale}.jpg`, width: 1200, height: 630, alt: site.brand[locale] }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [`${SITE_URL}/og/og-${locale}.jpg`] },
  };
}
