import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import { ArtTile, BracketCard, CarouselCard } from "@/components/art/Cards";
import { CalendarGrid } from "@/components/art/CalendarGrid";
import { Mark, Stage } from "@/components/art/Stage";
import { Carousel } from "@/components/Carousel";
import { HeroApp } from "@/components/HeroVisual";
import { PlanningRow } from "@/components/PlanningRow";
import { BookButton, Container, Section, Tbc } from "@/components/ui";

export const ensureStatic = "navigation";

const page = {
  title: "Promotion and pricing optimisation for retailers",
  social: "Find the margin. Decide in days. Hold it every season.",
  description: site.description,
  path: "/",
};

export const metadata = pageMetadata(page);

const capabilities = [
  { art: "depth", title: "Stop discounting deeper than you need", text: "Would 40% have sold the same as 50%?", href: "/how-we-measure-it#depth" },
  { art: "shift", title: "Stop paying for sales you'd make anyway", text: "Did that promotion lift sales, or move them?", href: "/how-we-measure-it#uplift" },
  { art: "margin", title: "See what each promotion really made you", text: "What did it do to margin?", href: "/how-we-measure-it#three-answers" },
  { art: "volume", title: "Find the prices that cost you volume", text: "Where is pricing holding back volume?", href: "/how-we-measure-it" },
  { art: "shortlist", title: "Know what to run before anyone asks", text: "Which products, which mechanic, which depth next?", href: "/how-we-measure-it#choosing" },
  { art: "lands", title: "Get answers where your team already plans", text: "Will your team actually use it?", href: "/#what-you-get" },
] as const;

const traceRows = [
  { label: "Baseline: what would have sold anyway", value: "£6.2M", source: "Your sales history, by product and market" },
  { label: "Measured response at the chosen depths", value: "+£1.12M", source: "Depths you ran: 10%, 20%, 40%, 50%" },
  { label: "Margin given away on discount", value: "−£0.28M", source: "Your cost prices, by line" },
] as const;

export default function Home() {
  return (
    <>
      <JsonLd data={pageJsonLd(page)} />
      <section aria-labelledby="hero-title">
        <Container className="pt-16 pb-14 sm:pt-24 sm:pb-20">
          <h1
            id="hero-title"
            className="text-[clamp(1.75rem,8.6vw,2.5rem)] leading-[1.1] font-normal tracking-[-0.03em] whitespace-nowrap sm:text-[3.25rem]"
          >
            <span className="block text-fg">Find the margin.</span>
            <span className="block text-muted">Decide in days.</span>
            <span className="block text-muted">Hold it every season.</span>
          </h1>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <BookButton />
            <div className="flex flex-col gap-2.5 sm:items-end">
              <p className="text-[11px] tracking-[0.08em] text-faint">PARTNERS</p>
              <Partners />
            </div>
          </div>
        </Container>

        <Container className="pb-24 sm:pb-32">
          <HeroApp />
        </Container>
      </section>

      <Carousel
        title="Where your margin is leaking"
        subtitle="Six leaks, found in your own data, before your next calendar opens."
      >
        {capabilities.map((c) => (
          <CarouselCard key={c.art} {...c} />
        ))}
      </Carousel>

      <Section
        id="what-you-get"
        index="01"
        label="What you get"
        title="It tells you what to run next"
        subtitle="in the app your team plans in"
        visual={
          <>
            <Stage texture="a" innerClassName="lg:py-24">
              <div className="relative mx-auto max-w-[920px]">
                <AgentNote className="mb-5 max-w-[360px] lg:-ml-10" />
                <PlanningRow />
              </div>
            </Stage>
            <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              <ArtTile art="measure" title="It measures" href="/how-we-measure-it#uplift">
                Which promotions and prices made money across the whole range, and which quietly
                lost it.
              </ArtTile>
              <ArtTile art="predict" title="It predicts" href="/how-we-measure-it#depth">
                Which products should go on promotion next, which mechanic, how deep, and what each
                option would do to revenue, margin and stock.
              </ArtTile>
              <ArtTile art="levers" title="It chooses" href="/how-we-measure-it#choosing">
                More combinations than any team can look through. We work them out and surface only
                the winning ones.
              </ArtTile>
            </div>
          </>
        }
      >
        <div className="mt-12 space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-[1.5]">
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
        id="use-cases"
        index="02"
        label="Use cases"
        title="Three different right answers"
        subtitle="depending on what the season is for"
        visual={
          <ol className="grid gap-4 sm:gap-5 lg:grid-cols-3">
            <li>
              <BracketCard index="01" art="protect" title="Protect margin." href="/how-we-measure-it#depth">
                Cut the depth that buys nothing and keep the promotions that pay.
              </BracketCard>
            </li>
            <li>
              <BracketCard index="02" art="grow" title="Grow revenue." href="/how-we-measure-it#uplift">
                Promote what really adds sales, and find the everyday prices that cost you volume.
              </BracketCard>
            </li>
            <li>
              <BracketCard index="03" art="clear" title="Clear stock." href="/how-we-measure-it#three-answers">
                The products, the mechanic and the depth that move it, often from a shorter list.
              </BracketCard>
            </li>
          </ol>
        }
      />

      <Section
        id="the-5x"
        index="03"
        label="The 5x"
        title={
          <>
            We find at least <Tbc>5x</Tbc> our fee
          </>
        }
        subtitle="in margin you are giving away"
        visual={
          <Stage texture="c">
            <TraceCard />
          </Stage>
        }
      >
        <div className="mt-12 space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-[1.5]">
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
        <CalendarGrid className="[mask-image:radial-gradient(ellipse_50%_50%_at_center,black_35%,transparent_100%)]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_36rem_16rem_at_center,rgba(11,11,12,0.92),rgba(11,11,12,0))]"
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

const appSurface = "[font-family:-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] text-[#ececec]";

function AgentNote({ className }: { className: string }) {
  return (
    <div className={`rounded-2xl border border-[#2b2b2b] bg-[#222222] p-4 pb-3.5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] ${appSurface} ${className}`}>
      <div className="flex items-center justify-between text-[11px] text-[#9a9a9a]">
        <span className="flex items-center gap-2 text-[13px] font-medium text-[#ececec]">
          <Mark className="size-3.5" />
          Nobody asked
        </span>
        <span className="tabular-nums">06:02</span>
      </div>
      <p className="mt-2 text-[14px] leading-relaxed">
        Spring calendar opens Monday. Of 240 beauty lines, 18 are worth promoting. Margin plan ready.
      </p>
    </div>
  );
}

function Glyph({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`size-3 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>
      <path d={d} />
    </svg>
  );
}

const thumb = "M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z";

function TraceCard() {
  return (
    <div className={`mx-auto max-w-[760px] overflow-hidden rounded-[20px] border border-[#2b2b2b] bg-[#181818] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)] ${appSurface}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[#2b2b2b] px-4 py-3 sm:px-6">
        <span className="text-[14px] font-semibold tracking-[-0.01em]">The working</span>
        <span className="truncate text-[11px] text-[#9a9a9a]">Spring · Beauty · Margin</span>
      </div>
      <div className="space-y-5 px-4 py-5 sm:px-8 sm:py-7">
        <div className="flex justify-end">
          <p className="max-w-[85%] rounded-[20px] bg-[#2f2f2f] px-4 py-2.5 text-[15px] leading-[1.55] sm:max-w-[75%]">
            Why is margin £840k better than last spring&apos;s plan?
          </p>
        </div>
        <div className="text-[15px] leading-relaxed">
          <p className="font-semibold">Margin better than last spring&apos;s plan</p>
          <p className="mt-1 text-[2.5rem] leading-none font-semibold tracking-[-0.03em] text-accent tabular-nums sm:text-[3rem]">£840k</p>
          <div className="mt-4 overflow-hidden rounded-xl border border-[#2b2b2b]">
            <table className="w-full text-[13px]">
              <tbody>
                {traceRows.map(({ label, value, source }) => (
                  <tr key={label} className="border-b border-[#2b2b2b] last:border-0">
                    <td className="px-3 py-2 align-top">
                      {label}
                      <span className="mt-0.5 block text-[12px] text-[#9a9a9a]">↳ {source}</span>
                    </td>
                    <td className="px-3 py-2 text-right align-top whitespace-nowrap tabular-nums">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <blockquote className="mt-4 border-l-2 border-warn/70 pl-3">
            <span className="font-semibold text-warn">Fragrance: no depth recommendation.</span>{" "}
            <span className="text-[#9a9a9a]">Depth never varied, so there is nothing to measure it against.</span>
          </blockquote>
          <p className="mt-3 text-[#9a9a9a] italic">Illustrative figures</p>
        </div>
        <div aria-hidden className="-mt-3 flex items-center gap-2 text-[11px] text-[#9a9a9a]/70">
          <Mark className="size-3 text-[#ececec]/60" />
          <span className="flex items-center gap-1 px-1.5 py-1">
            <Glyph d="M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
            Copy
          </span>
          <Glyph d={thumb} />
          <Glyph d={thumb} className="-scale-y-100" />
          <span className="px-1.5 py-1">Pin this question</span>
        </div>
      </div>
    </div>
  );
}

const partners = [
  {
    name: "databricks",
    label: "Databricks",
    fill: "fill-[#FF3621]",
    path: "M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308Z",
  },
  {
    name: "OpenAI",
    label: "OpenAI",
    fill: "fill-fg",
    path: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
  },
];

function Partners() {
  return (
    <span className="inline-flex shrink-0 items-center gap-5 text-[15px] whitespace-nowrap text-muted">
      {partners.map((p) => (
        <span key={p.name} className="inline-flex items-center gap-2">
          <svg aria-hidden viewBox="0 0 24 24" className={`size-5 ${p.fill}`}>
            <path d={p.path} />
          </svg>
          <span className="font-semibold tracking-[-0.01em] text-fg">{p.name}</span>
        </span>
      ))}
    </span>
  );
}
