import { PlanningRow } from "@/components/PlanningRow";
import { BookButton, Container, CtaRow, Section, Tbc } from "@/components/ui";

export const ensureStatic = "navigation";

const questions = [
  "Would 40% have sold the same as 50%?",
  "Did that promotion lift sales, or move them?",
  "What did it do to margin?",
  "Where is pricing holding back volume?",
];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[size:calc(100%/12)_100%] opacity-40"
        />
        <Container className="relative pt-14 pb-14 sm:pt-24 md:pt-28">
          <h1
            id="hero-title"
            className="text-[clamp(1.75rem,8.6vw,2.5rem)] leading-[1.06] font-normal tracking-[-0.035em] whitespace-nowrap text-fg sm:text-[3.75rem] lg:text-[4.5rem]"
          >
            <span className="block">Find the margin.</span>
            <span className="block">Decide in days.</span>
            <span className="block">Hold it every season.</span>
          </h1>
          <p className="balance mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
            We tell you which promotions and prices make money across your whole range, and put
            the answers where your team plans.
          </p>
          <CtaRow className="mt-8" />
        </Container>
        <Container className="relative pb-20 sm:pb-28">
          <PlanningRow />
        </Container>
      </section>

      {/* 2. The four questions */}
      <Section id="questions" index="01" label="The four questions" title="Four questions, answered">
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {questions.map((q, i) => (
            <li key={q} className="flex flex-col gap-6 bg-bg p-6 sm:p-8">
              <span className="num text-sm text-faint">0{i + 1}</span>
              <p className="balance text-[1.6rem] leading-[1.2] tracking-[-0.02em] text-fg sm:text-[2rem]">
                {q}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-xl text-fg sm:text-2xl">
          All four, from your own data, before your next calendar opens.
        </p>
      </Section>

      {/* 3. What you get */}
      <Section
        id="what-you-get"
        index="02"
        label="What you get"
        title="It tells you what to run next"
        aside={<SpeaksFirst />}
      >
        <div className="mt-6 max-w-[40rem] space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Hundreds of products, dozens of locations, every mechanic at every depth, every week
            of the calendar. More combinations than anyone could look through — so we work them
            all out and surface the winners.
          </p>
          <p>
            Say what the season is for: revenue, margin, or clearing stock. You get the products
            to promote, the mechanic and the depth.
          </p>
          <p className="text-fg">It runs every day, in the app your team plans in, and speaks first.</p>
        </div>
      </Section>

      {/* 4. Proof */}
      <Section
        id="proof"
        index="03"
        label="Proof"
        title={
          <>
            <Tbc>£200M</Tbc> of measured margin impact
          </>
        }
      >
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-muted">
          We build and run retail analytics for <Tbc>one of the largest retail groups in the Gulf</Tbc>,
          across hundreds of products and <Tbc>X</Tbc> markets. Registered Databricks partner.
        </p>
        <DatabricksMark />
      </Section>

      {/* 5. How it works */}
      <Section id="how-it-works" index="04" label="How it works" title="Three steps">
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          <Step n="1" title="Your finance team approves the method.">
            Week one, before any analysis. No disputed numbers later.
          </Step>
          <Step n="2" title="We measure what would have sold anyway.">
            Every promotion and price across your range, against a baseline built from your own
            history. It runs inside your environment — your data does not leave.
          </Step>
          <Step n="3" title="The answers land in the app.">
            Your team plans against them, every calendar.
          </Step>
        </ol>
      </Section>

      {/* 6. The 5x */}
      <Section
        id="the-5x"
        index="05"
        label="The 5x"
        title={
          <>
            We find at least <Tbc>5x</Tbc> our fee in margin you are giving away
          </>
        }
      >
        <div className="mt-6 max-w-[40rem] space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Measured with the method your own finance team approved in week one. Every figure
            traces back to the data it came from, so your own team can check it.
          </p>
          <p className="border-l border-accent/60 pl-5 text-fg">
            And where we cannot measure something properly, we say so. A category that never
            varied its depth cannot tell you what the right depth is, and we will not pretend
            otherwise.
          </p>
        </div>
      </Section>

      {/* 7. Close */}
      <section aria-labelledby="close-title" className="border-t border-line">
        <Container className="py-24 text-left sm:py-32">
          <h2
            id="close-title"
            className="balance max-w-[48rem] text-[2rem] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[2.75rem]"
          >
            See what your next calendar should look like
          </h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-xl">
            Twenty minutes, and we will show you how we work it out on a range like yours.
          </p>
          <div className="mt-9">
            <BookButton />
          </div>
        </Container>
      </section>
    </>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-5 bg-bg p-6 sm:p-8">
      <span className="num flex size-9 items-center justify-center rounded-full border border-line-strong text-sm text-fg">
        {n}
      </span>
      <h3 className="balance text-xl leading-snug text-fg">{title}</h3>
      <p className="text-[15px] leading-relaxed text-muted">{children}</p>
    </li>
  );
}

/** Product sequence for block 3: the app speaks first, the planner decides, it lands in the plan. */
function SpeaksFirst() {
  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-3">
      <ProductCard step="It speaks first" meta="06:02 · Nobody asked">
        <div className="flex gap-3">
          <span aria-hidden className="mt-1 size-2 shrink-0 rounded-full bg-accent" />
          <p className="text-[15px] leading-relaxed text-fg">
            Spring calendar opens Monday. Of 240 beauty lines, 18 are worth promoting. Margin plan
            ready.
          </p>
        </div>
      </ProductCard>

      <ProductCard step="You choose the goal" meta="Spring · Beauty">
        <dl className="num divide-y divide-line text-[15px]">
          {[
            ["Revenue", "31", "£2.6M"],
            ["Margin", "18", "£840k"],
            ["Clear stock", "24", "92%"],
          ].map(([k, n, v]) => {
            const chosen = k === "Margin";
            return (
              <div key={k} className={`flex items-baseline justify-between gap-3 py-2.5 ${chosen ? "text-fg" : "text-muted"}`}>
                <dt className="flex items-center gap-2">
                  {chosen && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
                  {k}
                </dt>
                <dd className="flex gap-5">
                  <span>{n} lines</span>
                  <span className={chosen ? "text-accent" : ""}>{v}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </ProductCard>

      <ProductCard step="It lands in the plan" meta="Spring plan · week 1–6">
        <ul className="num space-y-2.5 text-[15px]">
          {[
            ["Hydrating serum 30ml", "30%"],
            ["SPF 50 face fluid", "40%"],
            ["Night repair cream 50ml", "30%"],
          ].map(([p, d]) => (
            <li key={p} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-fg">
                <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-accent">
                  <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                {p}
              </span>
              <span className="text-muted">{d}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-faint">Accepted in the planning screen. No export.</p>
      </ProductCard>
    </div>
  );
}

function ProductCard({
  step,
  meta,
  children,
}: {
  step: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 text-xs">
        <span className="text-fg">{step}</span>
        <span className="text-faint">{meta}</span>
      </div>
      <div className="flex-1 p-5">{children}</div>
      <p className="px-5 pb-4 text-[11px] tracking-wide text-faint uppercase">Illustrative</p>
    </div>
  );
}

function DatabricksMark() {
  // Placeholder lockup. Replace with the official Databricks partner badge file before launch.
  return (
    <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-sm text-muted">
      <svg aria-hidden viewBox="0 0 20 20" className="size-4 text-fg">
        <path d="M10 2 18 6.5 10 11 2 6.5Z M2 10l8 4.5 8-4.5 M2 13.5 10 18l8-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      Databricks partner
    </p>
  );
}
