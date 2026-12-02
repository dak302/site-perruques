import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/bellefair/400.css";
import "@fontsource/heebo/300.css";
import "@fontsource/heebo/400.css";
import "@fontsource/heebo/500.css";
import "@fontsource/heebo/600.css";
import { site } from "@/lib/config";
import { dirOf, isLocale, locales, t } from "@/lib/i18n";
import { SiteHeader } from "@/components/SiteHeader";
import "../globals.css";



export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#f7f3ea" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);
  return {
    title: { default: `${site.brand[locale]} · ${d.hero.title}`, template: `%s · ${site.brand[locale]}` },
    description: d.hero.subtitle,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);
  return (
    <html lang={locale} dir={dirOf(locale)}>
      <body className="has-tubelight">
        <a href="#main" className="skip">{d.nav.skip}</a>
        <SiteHeader
          locale={locale}
          brand={site.brand[locale]}
          labels={{ home: d.nav.home, wigs: d.nav.wigs, book: d.nav.appointment, visit: d.nav.visit, menu: d.nav.menu }}
        />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <span>{site.brand[locale]} · {site.address[locale]}</span>
            <span>© {new Date().getFullYear()} · {d.footer.rights}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
