import type { Metadata } from "next";
import { Container, CtaRow } from "@/components/ui";

export const ensureStatic = "navigation";

// DRAFT COPY: the brief gives no final copy for this page. Everything below restates the
// brief's own positioning and must be signed off before launch.

const description =
  "Squared X measures which promotions and prices make money for multi-market retailers, and puts the answers in the app their team plans in.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Squared X", description, url: "/about" },
};

const points = [
  {
    title: "Retail first",
    body: "We work on one question: which promotions and prices make money, product by product and market by market.",
  },
  {
    title: "Answers, not a platform",
    body: "You get the products to promote, the mechanic and the depth, for whatever the season is for.",
  },
  {
    title: "Inside your environment",
    body: "The measurement runs where your data already lives. Registered Databricks partner.",
  },
  {
    title: "Checkable",
    body: "Your finance team approves the method in week one, and every figure traces back to the data it came from.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container className="py-16 sm:py-24">
        <p className="text-[15px] text-muted">About</p>
        <h1 className="balance mt-4 max-w-[22ch] text-[2.5rem] leading-[1.06] tracking-[-0.03em] text-fg sm:text-[3.5rem]">
          We work out what your next calendar should run
        </h1>
        <p className="balance mt-6 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-xl">
          Squared X works with retailers who run hundreds of products across more than one country,
          and want every promotion and price to earn its place.
        </p>
      </Container>

      <section aria-label="How we work" className="border-t border-line">
        <Container className="py-16 sm:py-20">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {points.map((p, i) => (
              <li key={p.title} className="bg-bg p-6 sm:p-8">
                <span className="num text-sm text-faint">0{i + 1}</span>
                <h2 className="mt-5 text-xl text-fg">{p.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
          <CtaRow className="mt-12" />
        </Container>
      </section>
    </>
  );
}
