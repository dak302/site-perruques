import { asset } from "@/lib/asset";

// Photo responsive : le téléphone charge une version WebP à sa taille (400, 800 ou 1200 px),
// les vieux navigateurs gardent le JPEG d'origine. Les versions sont créées par scripts/images.mjs.
const widths = [400, 800, 1200];

export function Picture({
  src, alt, sizes, eager = false, width = 1200, height = 1500,
}: { src: string; alt: string; sizes: string; eager?: boolean; width?: number; height?: number }) {
  // src : chemin dans /public, par ex. "/wigs/flora-01.jpg"
  const [, dir, file] = src.split("/");
  const base = `${dir}-${file.replace(/\.[^.]+$/, "")}`;
  const srcSet = widths.map((w) => `${asset(`/_img/${base}-${w}.webp`)} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(src)}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
