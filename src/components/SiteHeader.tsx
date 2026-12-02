"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, House, MapPin, ShoppingBag } from "lucide-react";
import type { Locale } from "@/lib/config";
import { languageName, locales } from "@/lib/i18n";
import { NavBar } from "@/components/ui/tubelight-navbar";

type Labels = { home: string; wigs: string; book: string; visit: string; menu: string };

const short: Record<Locale, string> = { he: "עב", fr: "FR", en: "EN" };

export function SiteHeader({ locale, brand, labels }: { locale: Locale; brand: string; labels: Labels }) {
  const pathname = (usePathname() || `/${locale}/`).replace(/\/$/, "");
  const rest = pathname.split("/").slice(2).join("/");
  const page = rest.split("/")[0];

  // Sur l'accueil, l'onglet « Venir » s'allume quand la section adresse et horaires est à l'écran.
  const [atVisit, setAtVisit] = useState(false);
  useEffect(() => {
    setAtVisit(false);
    const el = document.getElementById("visit");
    if (!el || page !== "") return;
    const io = new IntersectionObserver(([e]) => setAtVisit(e.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [page]);

  const items = [
    { name: labels.home, url: `/${locale}/`, icon: House },
    { name: labels.wigs, url: `/${locale}/wigs/`, icon: ShoppingBag },
    { name: labels.book, url: `/${locale}/book/`, icon: CalendarDays },
    { name: labels.visit, url: `/${locale}/#visit`, icon: MapPin },
  ];
  const active =
    page === "" ? (atVisit ? labels.visit : labels.home) : page === "wigs" ? labels.wigs : page === "book" ? labels.book : null;

  return (
    <>
      <header className="header">
        <div className="wrap header__row">
          <Link href={`/${locale}/`} className="brand">
            {brand}
          </Link>
          <nav className="lang" aria-label="Language">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}/${rest ? `${rest}/` : ""}`}
                lang={l}
                hrefLang={l}
                aria-label={languageName[l]}
                aria-current={l === locale ? "true" : undefined}
              >
                <span className="lang__long">{languageName[l]}</span>
                <span className="lang__short" aria-hidden="true">{short[l]}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <NavBar items={items} active={active} label={labels.menu} />
    </>
  );
}
