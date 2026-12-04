import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import { AppWindow, Stage } from "@/components/art/Stage";
import { BookButton, Container, CtaRow, IndexLabel } from "@/components/ui";
import { site } from "@/lib/site";

export const ensureStatic = "navigation";

const description =
  "Book twenty minutes and we will show you how we work out the next calendar on a range like yours.";

const page = { title: "Contact us and book a demo", social: "See what your next calendar should look like", description, path: "/contact" };

export const metadata = pageMetadata(page);

const channels = [
  { label: "Book a demo", href: "/book", text: "Pick a time that suits you" },
  { label: "LinkedIn", href: site.linkedin, text: "Squared X" },
];

export default function ContactPage() {
  return (
    <Container className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <JsonLd data={pageJsonLd(page)} />
      <IndexLabel index="00" label="Contact" />
      <h1 className="balance mt-14 max-w-[22ch] text-[2.5rem] leading-[1.06] tracking-[-0.03em] text-fg sm:mt-20 sm:text-[3.5rem]">
        See what your next calendar should look like
      </h1>
      <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-[1.375rem] sm:leading-[1.45]">
        Twenty minutes, and we will show you how we work it out on a range like yours.
      </p>
      <CtaRow className="mt-9" />

      <Stage texture="d" className="mt-16 sm:mt-20">
        <AppWindow title="Book a demo" meta="20 minutes" className="mx-auto max-w-[560px]">
          <dl className="divide-y divide-white/[0.06]">
            {channels.map((c) => (
              <div key={c.label} className="flex items-center justify-between gap-6 px-5 py-4">
                <dt className="text-sm text-faint">{c.label}</dt>
                <dd className="text-fg">
                  <Link href={c.href} className="underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                    {c.text}
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-white/[0.06] px-5 py-5">
            <BookButton />
          </div>
        </AppWindow>
      </Stage>
    </Container>
  );
}
