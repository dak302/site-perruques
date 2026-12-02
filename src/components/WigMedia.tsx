import type { Wig } from "@/data/wigs";
import { Picture } from "./Picture";
import { WigArt } from "./WigArt";

export function WigMedia({
  wig, alt, eager = false, sizes = "(min-width: 880px) 33vw, 50vw",
}: { wig: Pick<Wig, "photo" | "length_cm" | "texture" | "color"> & { id: number | string }; alt: string; eager?: boolean; sizes?: string }) {
  if (wig.photo) return <Picture src={`/wigs/${wig.photo}`} alt={alt} sizes={sizes} eager={eager} />;
  return <WigArt id={wig.id} lengthCm={wig.length_cm} texture={wig.texture} color={wig.color} title={alt} />;
}
