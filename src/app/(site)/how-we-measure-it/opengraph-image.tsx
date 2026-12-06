import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "How we decide what you should run. Squared X";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg(["How we decide", "what you should run."], "The real effect of every promotion and price, and what to run next.");
}
