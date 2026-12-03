import type { Metadata } from "next";
import { Container, CtaRow } from "@/components/ui";
import { site } from "@/lib/site";

export const ensureStatic = "navigation";

const description =
  "Book twenty minutes and we will show you how we work out the next calendar on a range like yours.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Squared X", description, url: "/contact" },
};

const channels = [
  { label: "Book a call", href: site.bookingUrl, text: "Pick a time that suits you" },
  { label: "LinkedIn", href: site.linkedin, text: "Squared X" },
];

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-16 sm:py-24 md:grid-cols-12">
      <div className="md:col-span-7">
        <p className="text-[15px] text-muted">Contact</p>
        <h1 className="balance mt-4 text-[2.5rem] leading-[1.06] tracking-[-0.03em] text-fg sm:text-[3.5rem]">
          See what your next calendar should look like
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
          Twenty minutes, and we will show you how we work it out on a range like yours.
        </p>
        <CtaRow className="mt-9" />
      </div>

      <aside className="md:col-span-5">
        <dl className="divide-y divide-line rounded-2xl border border-line bg-panel">
          {channels.map((c) => (
            <div key={c.label} className="p-6">
              <dt className="text-sm text-faint">{c.label}</dt>
              <dd className="mt-2 text-fg">
                <a href={c.href} target="_blank" rel="noopener" className="underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                  {c.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </Container>
  );
}
