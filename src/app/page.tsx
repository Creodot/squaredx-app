import { PlanningRow } from "@/components/PlanningRow";
import { HeroApp, HeroCards } from "@/components/HeroVisual";
import { ArtTile, BracketCard } from "@/components/art/Cards";
import { AppWindow, FlowTexture, Stage } from "@/components/art/Stage";
import { BookButton, Container, CtaRow, Section, Tbc } from "@/components/ui";

export const ensureStatic = "navigation";

const questions = [
  { art: "depth", q: "Would 40% have sold the same as 50%?" },
  { art: "shift", q: "Did that promotion lift sales, or move them?" },
  { art: "margin", q: "What did it do to margin?" },
  { art: "volume", q: "Where is pricing holding back volume?" },
] as const;

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title">
        <Container className="pt-16 pb-14 sm:pt-24 sm:pb-16">
          <h1
            id="hero-title"
            className="text-[clamp(1.75rem,8.6vw,2.5rem)] leading-[1.08] font-normal tracking-[-0.03em] whitespace-nowrap sm:text-[3.5rem] lg:text-[4rem]"
          >
            <span className="block text-fg">Find the margin.</span>
            <span className="block text-fg">Decide in days.</span>
            <span className="block text-fg">Hold it every season.</span>
          </h1>
          <p className="balance mt-6 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-[1.375rem] sm:leading-[1.45]">
            We tell you which promotions and prices make money across your whole range, and put
            the answers where your team plans.
          </p>
          <CtaRow className="mt-9" />
        </Container>

        <Container className="pb-24 sm:pb-32">
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
            <div className="h-[360px] sm:h-[460px] lg:col-span-5">
              <HeroApp />
            </div>
            <div className="hidden h-[460px] sm:block lg:col-span-4">
              <HeroCards />
            </div>
            <div className="flex flex-col justify-end gap-8 pt-6 lg:col-span-3 lg:pt-0 lg:pl-4">
              <p className="text-[1.6rem] leading-[1.2] tracking-[-0.02em]">
                <span className="block text-fg">It measures.</span>
                <span className="block text-muted">It predicts.</span>
                <span className="block text-muted">It chooses.</span>
              </p>
              <div>
                <p className="text-sm text-faint">Optimise for</p>
                <ul className="mt-3 space-y-1.5 text-[15px] text-fg">
                  <li>Revenue</li>
                  <li>Margin</li>
                  <li>Clear stock</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section
        id="questions"
        index="01"
        label="The four questions"
        title="Four questions, answered"
        visual={
          <>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {questions.map((x, i) => (
                <BracketCard key={x.q} index={`0${i + 1}`} art={x.art} title={x.q} large />
              ))}
            </div>
            <p className="balance mt-14 max-w-[40rem] text-[1.75rem] leading-[1.2] tracking-[-0.02em] text-fg sm:text-[2.25rem]">
              All four, from your own data, before your next calendar opens.
            </p>
          </>
        }
      />

      <Section
        id="what-you-get"
        index="02"
        label="What you get"
        title="It tells you what to run next"
        visual={
          <>
            <Stage texture="a" innerClassName="lg:py-24">
              <div className="relative mx-auto max-w-[920px]">
                <AgentNote className="mb-5 max-w-[360px] lg:-ml-10" />
                <PlanningRow />
              </div>
            </Stage>
            <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              <ArtTile art="measure" title="It measures">
                Which promotions and prices made money across the whole range, and which quietly
                lost it.
              </ArtTile>
              <ArtTile art="predict" title="It predicts">
                Which products should go on promotion next, which mechanic, how deep, and what each
                option would do to revenue, margin and stock.
              </ArtTile>
              <ArtTile art="choose" title="It chooses">
                More combinations than any team can look through. We work them out and surface only
                the winning ones.
              </ArtTile>
            </div>
          </>
        }
      >
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-[1.5]">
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

      <Section
        id="proof"
        index="03"
        label="Proof"
        title={
          <>
            <Tbc>£200M</Tbc> of measured margin impact
          </>
        }
        visual={
          <Stage texture="b">
            <AppWindow title="Engagement" meta="Retail group" className="mx-auto max-w-[620px]">
              <dl className="divide-y divide-white/[0.06] text-[15px]">
                <LedgerRow label="Measured margin impact" value={<Tbc>£200M</Tbc>} big />
                <LedgerRow label="Client" value={<Tbc>one of the largest retail groups in the Gulf</Tbc>} />
                <LedgerRow label="Products" value="Hundreds" />
                <LedgerRow label="Markets" value={<Tbc>X</Tbc>} />
                <LedgerRow label="Partner" value={<DatabricksMark />} />
              </dl>
            </AppWindow>
          </Stage>
        }
      >
        <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl sm:leading-[1.5]">
          We build and run retail analytics for <Tbc>one of the largest retail groups in the Gulf</Tbc>,
          across hundreds of products and <Tbc>X</Tbc> markets. Registered Databricks partner.
        </p>
      </Section>

      <Section
        id="how-it-works"
        index="04"
        label="How it works"
        title="Three steps"
        visual={
          <ol className="grid gap-4 sm:gap-5 lg:grid-cols-3">
            <li>
              <BracketCard index="01" art="approve" title="Your finance team approves the method.">
                Week one, before any analysis. No disputed numbers later.
              </BracketCard>
            </li>
            <li>
              <BracketCard index="02" art="baseline" title="We measure what would have sold anyway.">
                Every promotion and price across your range, against a baseline built from your own
                history. It runs inside your environment — your data does not leave.
              </BracketCard>
            </li>
            <li>
              <BracketCard index="03" art="lands" title="The answers land in the app.">
                Your team plans against them, every calendar.
              </BracketCard>
            </li>
          </ol>
        }
      />

      <Section
        id="the-5x"
        index="05"
        label="The 5x"
        title={
          <>
            We find at least <Tbc>5x</Tbc> our fee in margin you are giving away
          </>
        }
        visual={
          <Stage texture="c">
            <TraceCard />
          </Stage>
        }
      >
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-[1.5]">
          <p>
            Measured with the method your own finance team approved in week one. Every figure
            traces back to the data it came from, so your own team can check it.
          </p>
          <p className="text-fg">
            And where we cannot measure something properly, we say so. A category that never
            varied its depth cannot tell you what the right depth is, and we will not pretend
            otherwise.
          </p>
        </div>
      </Section>

      <section aria-labelledby="close-title" className="relative isolate overflow-hidden border-t border-line">
        <FlowTexture
          texture="d"
          className="opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
        />
        <Container className="flex flex-col items-center py-36 text-center sm:py-48">
          <h2
            id="close-title"
            className="balance max-w-[40rem] text-[2rem] leading-[1.12] tracking-[-0.02em] text-fg sm:text-[2.75rem]"
          >
            See what your next calendar should look like
          </h2>
          <p className="balance mt-4 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-[1.375rem]">
            Twenty minutes, and we will show you how we work it out on a range like yours.
          </p>
          <BookButton className="mt-10" />
        </Container>
      </section>
    </>
  );
}

function AgentNote({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-white/15 bg-[#151518]/95 p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] backdrop-blur ${className}`}>
      <div className="flex items-center justify-between text-[11px] text-faint">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          Nobody asked
        </span>
        <span className="num">06:02</span>
      </div>
      <p className="mt-2 text-[14px] leading-relaxed text-fg">
        Spring calendar opens Monday. Of 240 beauty lines, 18 are worth promoting. Margin plan ready.
      </p>
    </div>
  );
}

function LedgerRow({ label, value, big = false }: { label: string; value: React.ReactNode; big?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-6 px-5 ${big ? "py-6" : "py-3.5"}`}>
      <dt className="text-muted">{label}</dt>
      <dd className={`num text-right ${big ? "text-[2rem] leading-none tracking-[-0.02em] sm:text-[2.5rem]" : "text-fg"}`}>
        {value}
      </dd>
    </div>
  );
}

// Illustrative working view: every number traces to its source, and weak measurements are flagged.
function TraceCard() {
  const rows = [
    ["Baseline: what would have sold anyway", "£6.2M", "Your sales history, by product and market"],
    ["Measured response at the chosen depths", "+£1.12M", "Depths you ran: 10%, 20%, 40%, 50%"],
    ["Margin given away on discount", "−£0.28M", "Your cost prices, by line"],
  ];
  return (
    <AppWindow title="The working" meta="Spring · Beauty · Margin" className="mx-auto max-w-[760px]">
      <div className="flex flex-wrap items-baseline justify-between gap-3 px-5 pt-6 pb-5">
        <span className="text-muted">Margin better than last spring&apos;s plan</span>
        <span className="num text-[2.5rem] leading-none tracking-[-0.03em] text-accent sm:text-[3rem]">£840k</span>
      </div>
      <ul className="divide-y divide-white/[0.06] border-t border-white/[0.06] text-[14px]">
        {rows.map(([k, v, src]) => (
          <li key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[1fr_auto] sm:gap-6">
            <span className="text-fg">{k}</span>
            <span className="num text-fg sm:text-right">{v}</span>
            <span className="text-xs text-faint sm:col-span-2">↳ {src}</span>
          </li>
        ))}
        <li className="flex gap-3 bg-warn/[0.06] px-5 py-4">
          <span aria-hidden className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-warn/60 text-[10px] text-warn">
            !
          </span>
          <span>
            <span className="text-fg">Fragrance: no depth recommendation.</span>{" "}
            <span className="text-muted">Depth never varied, so there is nothing to measure it against.</span>
          </span>
        </li>
      </ul>
      <p className="px-5 py-3 text-[11px] tracking-wide text-faint uppercase">Illustrative figures</p>
    </AppWindow>
  );
}

function DatabricksMark() {
  // Placeholder lockup. Replace with the official Databricks partner badge file before launch.
  return (
    <span className="inline-flex items-center gap-2 text-fg">
      <svg aria-hidden viewBox="0 0 20 20" className="size-4">
        <path d="M10 2 18 6.5 10 11 2 6.5Z M2 10l8 4.5 8-4.5 M2 13.5 10 18l8-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      Databricks
    </span>
  );
}
