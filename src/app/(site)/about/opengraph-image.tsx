import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "About Squared X";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg(["About Squared X."], "We measure which promotions and prices make money for multi-market retailers.");
}
