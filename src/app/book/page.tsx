import { DemoForm } from "@/components/DemoForm";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

const page = {
  title: "Book a demo",
  description: "Tell us a little about your range, then pick a time for a twenty-minute demo of Squared X.",
  path: "/book",
};

export const metadata = pageMetadata(page);

export default function BookPage() {
  return (
    <>
      <JsonLd data={pageJsonLd(page)} />
      <DemoForm />
    </>
  );
}
