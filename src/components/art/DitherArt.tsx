import Image from "next/image";

export type ArtName =
  | "depth"
  | "shift"
  | "margin"
  | "volume"
  | "measure"
  | "predict"
  | "choose"
  | "approve"
  | "baseline"
  | "lands"
  | "dial"
  | "drift"
  | "markdown"
  | "stockout";

export function DitherArt({ name, className }: { name: ArtName; className?: string }) {
  return <Image src={`/art/dither/${name}.svg`} alt="" width={276} height={276} unoptimized className={className} />;
}
