"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { frame, Icon, muted, Sidebar, skincare, type IconName } from "./AppKit";
import { Mark } from "./art/Stage";

const question = "Which skincare lines should we promote in May?";
const earlier = "Why did Lip edit beat its plan?";

const T = {
  type: 700,
  send: 2900,
  lookup: 3300,
  looked: 4300,
  firstQuery: 5800,
  secondQuery: 6600,
  answer: 6900,
  chart: 9000,
  check: 10500,
  checked: 11600,
  end: 17000,
};
const tick = 50;
const perChar = 11;

type Part = [string, boolean];

const answer: Part[] = [
  ["Promote ", false],
  ["Serums", true],
  [" and ", false],
  ["SPF", true],
  [" at 20% off. Together they add ", false],
  ["£46k", true],
  [" margin over last May's plan. The other lines barely move, so keep them at full price.", false],
];
const nextStep: Part[] = [
  ["Next step:", true],
  [" compare the depth scenarios for serums and SPF.", false],
];
const heading = "May · Skincare · Margin";
const bars = [
  { line: "Serums", value: 28 },
  { line: "SPF", value: 18 },
  { line: "Cleansers", value: 6 },
  { line: "Toners", value: 3 },
  { line: "Moisturisers", value: 1 },
];

const border = "border-[#2b2b2b]";
const card = `rounded-2xl border ${border} bg-[#212121]`;

function useTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [ms, setMs] = useState(T.end - 1000);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => setMs((m) => (m + tick) % T.end), tick);
    });
    const start = window.setTimeout(() => {
      setMs(0);
      io.observe(el);
    });
    return () => {
      clearTimeout(start);
      clearInterval(timer);
      io.disconnect();
    };
  }, []);
  return { ref, ms };
}

function Spinner({ className = "size-4" }: { className?: string }) {
  return (
    <span className="flex shrink-0 items-center justify-center">
      <Icon name="loader" className={`animate-spin ${className}`} />
    </span>
  );
}

function Streamed({ parts, budget }: { parts: Part[]; budget: number }) {
  let left = budget;
  return parts.map(([text, bold]) => {
    const shown = text.slice(0, Math.max(0, left));
    left -= text.length;
    return bold ? (
      <strong key={text} className="font-semibold">
        {shown}
      </strong>
    ) : (
      <span key={text}>{shown}</span>
    );
  });
}

function length(parts: Part[]): number {
  return parts.reduce((n, [text]) => n + text.length, 0);
}

function StepRow({ icon, title, summary, running, connector, sub }: {
  icon: IconName;
  title: string;
  summary: string;
  running: boolean;
  connector?: boolean;
  sub?: boolean;
}) {
  const size = sub ? "size-3.5" : "size-4";
  return (
    <div className={`relative flex items-center gap-3 ${sub ? "min-h-[30px]" : "py-1.5"}`}>
      {connector && <span className="absolute top-8 bottom-[-6px] left-[11px] w-px bg-[#2b2b2b]" />}
      <span className={`flex shrink-0 justify-center ${sub ? "w-3.5" : "size-6 items-center"}`}>
        {running ? <Spinner className={size} /> : <Icon name={icon} className={`${size} ${muted}`} />}
      </span>
      <span className={`min-w-0 flex-1 truncate text-[13px] leading-5 ${running ? "font-medium" : "text-[#ececec]/80"}`}>{title}</span>
      {!running && <span className={`shrink-0 text-[13px] tabular-nums ${muted}`}>{summary}</span>}
    </div>
  );
}

function activity(ms: number): string {
  if (ms < T.lookup) return "Thinking";
  if (ms < T.looked) return "Looking up categories";
  if (ms < T.firstQuery) return "Running 2 queries";
  if (ms < T.secondQuery) return "Running a query";
  return "Writing the answer";
}

function WorkCard({ ms }: { ms: number }) {
  const started = ms >= T.lookup;
  const looked = ms >= T.looked;
  const queries = [ms >= T.firstQuery, ms >= T.secondQuery];
  const done = queries.filter(Boolean).length;
  const querying = done < 2;
  const seconds = Math.floor((ms - T.send) / 500);
  return (
    <div className={`mt-1 ${card}`}>
      <div className={`flex min-h-[52px] items-center gap-2.5 px-4 py-2 ${started ? `border-b ${border}` : ""}`}>
        <Spinner className="size-[18px]" />
        <span className="shimmer-text min-w-0 flex-1 truncate text-[14px] font-semibold">{activity(ms)}</span>
        <span className={`text-[13px] tabular-nums ${muted}`}>Working · 0:{String(seconds).padStart(2, "0")}</span>
        <span className={`inline-flex h-7 items-center gap-1.5 rounded-full border ${border} bg-[#212121] px-2.5 text-[12px] font-medium`}>
          <Icon name="stop" className="size-3" />
          Stop
        </span>
      </div>
      {started && (
        <div className="px-4 pt-2 pb-3">
          <StepRow
            icon="search"
            title={looked ? "Looked up categories" : "Looking up categories"}
            summary="Skincare · 14 lines"
            running={!looked}
            connector={looked}
          />
          {looked && (
            <div className="flex gap-3 py-1.5">
              <span className="flex size-6 shrink-0 items-center justify-center">
                {querying ? <Spinner /> : <Icon name="layers" className={`size-4 ${muted}`} />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex min-h-6 items-center gap-2 text-[13px]">
                  <span className={querying ? "font-medium" : "text-[#ececec]/80"}>{querying ? "Running" : "Ran"} 2 queries at once</span>
                  <span className={`ml-auto pr-1 tabular-nums ${muted}`}>{querying ? `${done} of 2 done` : "2.3 s"}</span>
                </div>
                <StepRow sub icon="check" title="Margin by line, last three Mays" summary="42 rows" running={!queries[0]} />
                <StepRow sub icon="check" title="Sales response to promo depth" summary="126 rows" running={!queries[1]} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Line({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <div className={`-ml-2 flex min-h-11 items-center gap-2 px-2 text-[13px] ${muted}`}>{icon}{children}</div>;
}

function Chart({ shown }: { shown: boolean }) {
  return (
    <div className={`my-2 ${card} rounded-xl p-4 transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`}>
      <p className="mb-3 text-sm font-medium">Extra margin at 20% off vs last May, by line</p>
      <div className="flex gap-2">
        <div className={`flex h-[150px] flex-col justify-between pb-5 text-right text-[11px] tabular-nums ${muted}`}>
          {["30k", "20k", "10k", "0"].map((y) => (
            <span key={y} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">{y}</span>
          ))}
        </div>
        <div className="relative flex h-[150px] flex-1 flex-col">
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-5 flex flex-col justify-between">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`border-t border-dashed ${border}`} />
            ))}
          </div>
          <div className="relative flex flex-1 items-end justify-around px-2">
            {bars.map((b, i) => (
              <span
                key={b.line}
                className="w-[12%] rounded-t-[3px] transition-[height] duration-700 ease-out"
                style={{ height: shown ? `${(b.value / 30) * 100}%` : "0%", transitionDelay: `${i * 90}ms`, backgroundColor: skincare }}
              />
            ))}
          </div>
          <div className={`flex h-5 items-end justify-around px-2 text-[11px] ${muted}`}>
            {bars.map((b) => (
              <span key={b.line} className="w-[18%] text-center">{b.line}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Answer({ ms }: { ms: number }) {
  const budget = Math.floor((ms - T.answer) / perChar);
  const lead = heading.length + length(answer);
  const nextBudget = Math.floor((ms - T.chart - 900) / perChar);
  const finished = ms >= T.checked;
  return (
    <div className="flex flex-col gap-2">
      {finished ? (
        <Line icon={<Icon name="shield" className="size-4" />}>
          <span className="font-medium text-[#ececec]/80">Worked for 12 s</span> · 3 steps · 12 figures checked
          <Icon name="right" className="size-3.5" />
        </Line>
      ) : (
        <Line icon={<Icon name="done" className="size-4" />}>
          Looked up categories, ran 2 queries · 3.4 s
          <Icon name="right" className="size-3.5" />
        </Line>
      )}
      <div className="space-y-2 text-[15px] leading-relaxed">
        <p className="font-semibold">{heading.slice(0, Math.max(0, budget))}</p>
        <p>
          <Streamed parts={answer} budget={budget - heading.length} />
        </p>
        {budget > lead && <Chart shown={ms >= T.chart} />}
        {nextBudget > 0 && (
          <p>
            <Streamed parts={nextStep} budget={nextBudget} />
          </p>
        )}
        {finished && <p className="italic">Illustrative figures.</p>}
      </div>
      {ms >= T.check && !finished && (
        <div className="flex min-h-9 items-center gap-2 text-[13px]">
          <Spinner />
          <span className="shimmer-text font-medium">Checking the figures against the data</span>
        </div>
      )}
      {finished && (
        <div className={`flex items-center gap-2 text-[11px] ${muted}`}>
          <Mark className="size-3 text-[#ececec]/60" />
          <span className="flex items-center gap-1 px-1.5 py-1">
            <Icon name="copy" className="size-3" />
            Copy
          </span>
          <Icon name="thumb" className="size-3" />
          <Icon name="thumb" className="size-3 -scale-y-100" />
          <span className="px-1.5 py-1">Pin this question</span>
        </div>
      )}
    </div>
  );
}

function Input({ text, large }: { text: string; large?: boolean }) {
  return (
    <div className={`rounded-[22px] border ${border} bg-[#262626] px-4 pt-3.5 pb-2.5`}>
      <p className={`h-7 truncate text-[15.5px] ${text ? "" : muted}`}>
        {text || "Ask about your campaigns, categories, margins..."}
        {large && text && <span className="ml-px inline-block h-[18px] w-px translate-y-[3px] animate-pulse bg-[#ececec]" />}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <span className={`inline-flex h-8 items-center gap-1.5 rounded-full border ${border} px-3 text-[13px]`}>
          <Icon name="book" className="size-3.5" />
          Questions
          <span className={`text-[11px] ${muted}`}>/</span>
        </span>
        <span className={`ml-auto inline-flex items-center gap-1.5 text-[13px] ${muted}`}>
          <Mark className="size-3.5 text-[#ececec]" />
          SQX SQL Agent
          <Icon name="chevron" className="size-3" />
        </span>
        <span className={`flex size-8 items-center justify-center rounded-full ${text ? "bg-[#ececec] text-[#181818]" : "bg-[#3a3a3a] text-[#9a9a9a]"}`}>
          <Icon name="send" className="size-4" />
        </span>
      </div>
    </div>
  );
}

export function HeroChat() {
  const { ref, ms } = useTimeline();
  const sent = ms >= T.send;
  const typedText = question.slice(0, Math.max(0, Math.floor((ms - T.type) / 38)));
  return (
    <div ref={ref} className={frame}>
      <Sidebar active={sent ? "" : "New chat"} recents={sent ? [question, earlier] : [earlier]} />
      <div className={`relative flex min-w-0 flex-1 flex-col transition-opacity duration-500 ${ms > T.end - 600 ? "opacity-0" : "opacity-100"}`}>
        {sent ? (
          <>
            <div className={`flex h-14 shrink-0 items-center border-b ${border} pr-3 pl-5`}>
              <span className="flex-1 truncate text-[15px] font-semibold">{question}</span>
              <span className={muted}>···</span>
            </div>
            <div className="mx-auto flex w-full max-w-[720px] flex-1 flex-col gap-5 px-6 pt-6">
              <div className="flex justify-end">
                <p className="max-w-[75%] rounded-[20px] bg-[#2f2f2f] px-4 py-2.5 text-[15px] leading-[1.55]">{question}</p>
              </div>
              {ms < T.answer ? <WorkCard ms={ms} /> : <Answer ms={ms} />}
            </div>
            <div className="mx-auto w-full max-w-[720px] px-6 pb-4">
              <Input text="" />
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-4 pb-24">
            <div className="w-full max-w-[640px]">
              <div className="flex items-center justify-center gap-2.5">
                <Mark className="w-6" />
                <span className="text-[1.75rem] leading-none font-medium tracking-tight">Hi Alex.</span>
              </div>
              <p className={`mt-1 text-center text-[1.75rem] leading-snug font-medium tracking-tight ${muted}`}>Where should we start?</p>
              <div className="mt-8">
                <Input text={typedText} large />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
