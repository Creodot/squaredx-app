import type { Metadata } from "next";
import { DepthCurve } from "@/components/DepthCurve";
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
          <DepthCurve />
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

          <h2 id="hard">What makes this hard, and how we handle it</h2>
          <p>
            <strong>Nothing is ever fully off.</strong> Something is always promoted, so there is no
            clean before and after. We treat depth as a dial, not a switch.
          </p>
          <p>
            <strong>Prices drift.</strong> A discount only counts against what the customer expects
            to pay, so we build a reference price from your trading history, not the list price.
          </p>
          <p>
            <strong>Markdowns are not promotions.</strong> Clearing the end of a line is a different
            thing. Treating them alike makes every promotion look worse than it was.
          </p>
          <p>
            <strong>Stockouts hide demand.</strong> A promotion that sold out looks weaker than it
            was. We account for that instead of reading sales as demand.
          </p>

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
