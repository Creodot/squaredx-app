import type { Metadata } from "next";
import { DotStory } from "@/components/dots/DotStory";

export const ensureStatic = "navigation";

export const metadata: Metadata = {
  title: "Lab",
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return (
    <>
      <h1 className="sr-only">Lab</h1>
      <DotStory />
    </>
  );
}
