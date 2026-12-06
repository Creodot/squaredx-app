import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "See what your next calendar should look like. Squared X";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOg(["See what your next", "calendar should look like."], "Twenty minutes, on a range like yours.");
}
