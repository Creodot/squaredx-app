import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Book a demo. Squared X";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg(["Book a demo."], "Tell us about your range, then pick a time.");
}
