import type { Metadata } from "next";
import { HeroCards } from "@/components/HeroVisual";
import { BracketCard } from "@/components/art/Cards";
import { Container, CtaRow, IndexLabel } from "@/components/ui";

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
    art: "retail",
    title: "Retail first",
    body: "We work on one question: which promotions and prices make money, product by product and market by market.",
  },
  {
    art: "answers",
    title: "Answers, not a platform",
    body: "You get the products to promote, the mechanic and the depth, for whatever the season is for.",
  },
  {
    art: "inside",
    title: "Inside your environment",
    body: "The measurement runs where your data already lives. Registered Databricks partner.",
  },
  {
    art: "checkable",
    title: "Checkable",
    body: "Your finance team approves the method in week one, and every figure traces back to the data it came from.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <Container className="grid gap-12 pt-16 pb-24 sm:pt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <IndexLabel index="00" label="About" />
          <h1 className="balance mt-14 max-w-[22ch] text-[2.5rem] leading-[1.06] tracking-[-0.03em] text-fg sm:text-[3.5rem]">
            We work out what your next calendar should run
          </h1>
          <p className="balance mt-6 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-[1.375rem] sm:leading-[1.45]">
            Squared X works with retailers who run hundreds of products across more than one
            country, and want every promotion and price to earn its place.
          </p>
          <CtaRow className="mt-9" />
        </div>
        <div className="h-[380px] lg:col-span-5">
          <HeroCards />
        </div>
      </Container>

      <section aria-label="How we work" className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <IndexLabel index="01" label="How we work" />
          <ul className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2 sm:gap-5">
            {points.map((p, i) => (
              <li key={p.title}>
                <BracketCard index={`0${i + 1}`} art={p.art} title={p.title}>
                  {p.body}
                </BracketCard>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
