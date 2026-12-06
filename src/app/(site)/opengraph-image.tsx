import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Find the margin. Decide in days. Hold it every season. Squared X";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg(
    ["Find the margin.", "Decide in days.", "Hold it every season."],
    "We tell you which promotions and prices make money across your whole range.",
  );
}
