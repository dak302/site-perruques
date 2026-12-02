import type { MetadataRoute } from "next";
import { visibleWigs } from "@/data/wigs";
import { locales } from "@/lib/i18n";
import { pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Plan du site pour Google : toutes les pages, dans les trois langues, reliées entre elles.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "wigs/", "book/", "gift-card/", ...visibleWigs().map((w) => `wigs/${w.id}/`)];
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: pageUrl(l, p),
      changeFrequency: p.startsWith("wigs/") ? ("weekly" as const) : ("monthly" as const),
      priority: p === "" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, pageUrl(x, p)])) },
    })),
  );
}
