import type { Metadata } from "next";
import { DepthCurve } from "@/components/DepthCurve";
import { BracketCard } from "@/components/art/Cards";
import { Stage } from "@/components/art/Stage";
import { BookButton, Container } from "@/components/ui";

export const ensureStatic = "navigation";

const description =
  "How we measure the real effect of every promotion and price, find the right discount depth, and choose what to run next for revenue, margin or clearing stock.";

export const metadata: Metadata = {
  title: "How we measure it",
  description,
  alternates: { canonical: "/how-we-measure-it" },
  openGraph: { title: "How we decide what you should run | Squared X", description, url: "/how-we-measure-it" },
};

const toc = [
  ["uplift", "What uplift leaves out"],
  ["depth", "How we find the right depth"],
  ["choosing", "Choosing what to run next"],
  ["three-answers", "Three different right answers"],
  ["hard", "What makes this hard"],
  ["checking", "How you know we did it right"],
] as const;

const hard = [
  { art: "dial", lead: "Nothing is ever fully off.", body: "Something is always promoted, so there is no clean before and after. We treat depth as a dial, not a switch." },
  { art: "drift", lead: "Prices drift.", body: "A discount only counts against what the customer expects to pay, so we build a reference price from your trading history, not the list price." },
  { art: "markdown", lead: "Markdowns are not promotions.", body: "Clearing the end of a line is a different thing. Treating them alike makes every promotion look worse than it was." },
  { art: "stockout", lead: "Stockouts hide demand.", body: "A promotion that sold out looks weaker than it was. We account for that instead of reading sales as demand." },
] as const;

export default function MethodPage() {
  return (
    <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <nav aria-label="On this page" className="lg:sticky lg:top-28">
          <p className="mb-4 text-sm text-faint">On this page</p>
          <ol className="space-y-2.5 text-sm text-muted">
            {toc.map(([id, label], i) => (
              <li key={id} className="flex gap-3">
                <span className="num text-faint">0{i + 1}</span>
                <a href={`#${id}`} className="hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <article className="lg:col-span-9">
        <h1 className="balance max-w-[20ch] text-[2.5rem] leading-[1.06] tracking-[-0.03em] text-fg sm:text-[3.5rem]">
          How we decide what you should run
        </h1>

        <p className="mt-5 flex gap-3 text-[1.5rem] leading-none tracking-[-0.01em] text-faint sm:text-[1.75rem]">
          <span className="num">00</span>
          <span className="text-muted">The method</span>
        </p>

        <div className="prose-method mt-10">
          <h2 id="uplift">What uplift leaves out</h2>
          <p>
            A promotion runs and sales go up. Some of those customers were buying anyway, at full
            price. Some bought earlier than they would have, which borrows from next month. Some
            bought the discounted line instead of the full-price one beside it.
          </p>
          <p>
            Take all that out and what is left is the real effect. It is usually much smaller than
            the uplift. Sometimes it is negative.
          </p>

          <h2 id="depth">How we find the right depth</h2>
          <p>
            The more useful question is not whether a promotion worked, but whether it needed to be
            that deep.
          </p>
          <p>
            We measure how your customers respond across the depths you actually ran — 10%, 20%,
            40%, 50% — by product and by market. That shows where the extra ten points bought you
            nothing. In most ranges, several lines are discounted past the point where volume stops
            responding.
          </p>
        </div>
        <Stage texture="a" className="my-12" innerClassName="lg:py-14">
          <div className="mx-auto max-w-[760px]">
            <DepthCurve />
          </div>
        </Stage>
        <div className="prose-method">
          <p>The same measurement tells you where your everyday prices are costing you volume.</p>

          <h2 id="choosing">Choosing what to run next</h2>
          <p>
            Measuring what happened is the easy half. Deciding what to do is the hard half, because
            the right answer is different for every product in every location.
          </p>
          <p>
            Hundreds of products, dozens of locations, every mechanic at every depth, every week of
            the calendar. The number of possible plans runs into the millions, which is why last
            year&apos;s calendar, with a few changes, is the usual starting point.
          </p>
          <p>
            We build a picture of how each product responds in each place, score every option
            against what you are trying to achieve, and surface only the ones worth running. You
            never see the millions. You see the shortlist.
          </p>

          <h2 id="three-answers">Three different right answers</h2>
          <p>
            You tell it what the season is for. Maximise revenue, protect margin, or clear stock.
            Each one produces a different plan: different products, different depths, sometimes a
            shorter list.
          </p>
          <p>
            The same promotion can be the right call for one of those and the wrong call for
            another, which is why a single recommendation from a report is never enough.
          </p>

        </div>
        <ThreeAnswers />
        <div className="prose-method">
          <h2 id="hard">What makes this hard, and how we handle it</h2>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {hard.map((h, i) => (
            <li key={h.lead}>
              <BracketCard index={`0${i + 1}`} art={h.art} title={h.lead}>
                {h.body}
              </BracketCard>
            </li>
          ))}
        </ul>
        <div className="prose-method">
          <h2 id="checking">How you know we did it right</h2>
          <p>Your finance team approves the method in week one, before any analysis runs.</p>
          <p>
            Every figure traces back to the data it came from. Click a number and see how it was
            worked out. Your own analysts can reproduce any of it.
          </p>
          <p>
            And we tell you where the measurement is weak. If a category never varied its depth, we
            cannot tell you what the right depth is, and we say so instead of producing a confident
            number.
          </p>
        </div>

        <div className="mt-12">
          <BookButton />
        </div>
      </article>
    </Container>
  );
}

// Illustrative: the same range, three objectives, three different plans.
function ThreeAnswers() {
  const plans = [
    { goal: "Revenue", lines: "31", depths: "14 at 30%, 11 at 40%, 6 at 50%", outcome: "£2.6M" },
    { goal: "Margin", lines: "18", depths: "12 at 30%, 6 at 40%", outcome: "£840k" },
    { goal: "Clear stock", lines: "24", depths: "16 at 40%, 8 on 3 for 2", outcome: "92%" },
  ];
  return (
    <figure className="my-12">
      <ul className="grid gap-3 sm:grid-cols-3">
        {plans.map((p) => (
          <li key={p.goal} className="flex flex-col rounded-xl border border-line bg-panel p-5">
            <span className="text-sm text-muted">{p.goal}</span>
            <span className="num mt-6 text-[2.75rem] leading-none tracking-[-0.03em] text-fg">{p.lines}</span>
            <span className="mt-1 text-sm text-faint">products</span>
            <span className="num mt-4 text-sm text-muted">{p.depths}</span>
            <span className="num mt-auto pt-6 text-xl text-accent">{p.outcome}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-xs tracking-wide text-faint uppercase">
        Spring · Beauty · 240 products · Illustrative figures
      </figcaption>
    </figure>
  );
}
