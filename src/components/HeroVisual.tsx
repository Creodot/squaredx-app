"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { appType, frame, muted, panel, pill, skincare, lip, Icon, Sidebar } from "./AppKit";
import { FitScale } from "./FitScale";
import { HeroChat } from "./HeroChat";

function AppShot({ children, shown, tilt }: { children: ReactNode; shown: number; tilt?: boolean }) {
  return (
    <div aria-hidden className="relative overflow-y-clip">
      <FitScale width={1180} height={860} shown={shown} tilt={tilt}>
        {children}
      </FitScale>
      <div className="pointer-events-none absolute -inset-x-5 bottom-0 h-2/5 sm:-inset-x-8 bg-[linear-gradient(to_bottom,transparent,#0b0b0c_90%)]" />
    </div>
  );
}

export function HeroApp() {
  return (
    <AppShot shown={0.68}>
      <HeroChat />
    </AppShot>
  );
}

const xs = [10.7, 17.1, 25.7, 32.1, 40.7, 47.1, 55.7, 62.1, 70.7, 77.1, 85.7, 92.1];
const radii = [10, 10, 9, 9, 8, 8, 6.5, 6.5, 5, 5, 3.5, 3.5];
const picks = [
  { i: 3, margin: "148k", pct: "41%", sales: "362k", split: "46%" },
  { i: 5, margin: "151k", pct: "44%", sales: "343k", split: "49%" },
  { i: 7, margin: "144k", pct: "47%", sales: "318k", split: "53%" },
  { i: 1, margin: "139k", pct: "37%", sales: "389k", split: "42%" },
] as const;
type Pick = (typeof picks)[number];
const glide = "duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]";
const series = [
  { name: "SKINCARE", color: skincare, ys: [58.4, 50.7, 56, 49, 57, 50.8, 61.6, 56.1, 69.6, 64.9, 81.2, 77.2] },
  { name: "LIP", color: lip, ys: [31.1, 21.9, 28.1, 19.8, 29.4, 22, 34.8, 28.3, 44.4, 38.8, 58.3, 53.5] },
];
const xTicks = ["30%", "35%", "40%", "45%", "50%", "55%"];
const yTicks = ["80k", "70k", "60k", "50k", "40k"];
const tick = "absolute text-[11px] text-[#898781] tabular-nums";
const axisTitle = "text-[12px] font-medium text-[#898781]";

function Bubbles({ pick, shown }: { pick: number; shown: boolean }) {
  return (
    <svg className="absolute inset-0 size-full overflow-visible">
      <rect width="100%" height="100%" fill="none" stroke="#2c2c2a" />
      {yTicks.map((t, i) => (
        <line key={t} x1="0" x2="100%" y1={`${i * 25}%`} y2={`${i * 25}%`} stroke="#2c2c2a" />
      ))}
      {xTicks.map((t, i) => (
        <line key={t} x1={`${i * 17.86}%`} x2={`${i * 17.86}%`} y1="0" y2="100%" stroke="#2c2c2a" />
      ))}
      {series.map((s, si) =>
        s.ys.map((y, i) => (
          <g
            key={`${s.name}${i}`}
            className={`transition-transform ${glide} [transform-box:fill-box] [transform-origin:center]`}
            style={{ transform: `scale(${shown ? 1 : 0})`, transitionDelay: `${400 + i * 45 + si * 120}ms` }}
          >
            <circle
              cx={`${xs[i]}%`}
              cy={`${y}%`}
              r={radii[i]}
              fill={s.color}
              stroke={s.color}
              className="transition-[fill-opacity] duration-500"
              style={{ fillOpacity: i === pick ? 0.9 : 0.5, strokeOpacity: 0.9 }}
            />
          </g>
        )),
      )}
    </svg>
  );
}

function Picked({ pick }: { pick: number }) {
  const r = radii[pick];
  return series.map((s) => {
    const at = { left: `${xs[pick]}%`, top: `${s.ys[pick]}%` };
    return (
      <Fragment key={s.name}>
        <span
          className={`absolute rounded-full border-[1.5px] border-white transition-all ${glide}`}
          style={{ ...at, width: r * 2 + 3, height: r * 2 + 3, transform: "translate(-50%, -50%)" }}
        />
        <span
          className={`absolute text-[12px] font-semibold whitespace-nowrap transition-all [text-shadow:0_0_3px_#222,0_0_3px_#222,0_0_3px_#222] ${glide}`}
          style={{ ...at, color: s.color, transform: `translate(calc(-100% - ${r + 7}px), -50%)` }}
        >
          {s.name}
        </span>
      </Fragment>
    );
  });
}

function Explorer({ className, pick = picks[0].i, shown = true }: { className: string; pick?: number; shown?: boolean }) {
  return (
    <section className={`flex flex-col px-5 pt-5 pb-4 ${panel} ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold">Scenario explorer</p>
          <p className={`truncate text-[12.5px] ${muted}`}>
            Every category starts at its best scenario. Click a bubble to change one; drag to zoom.
          </p>
        </div>
        <span className={`flex shrink-0 items-center gap-3 pt-1 text-[12px] ${muted}`}>
          24/24
          <Icon name="filter" />
        </span>
      </div>
      <div className="mt-6 flex min-h-0 flex-1">
        <span className={`flex w-4 items-center justify-center ${axisTitle}`}>
          <span className="-rotate-90">Margin</span>
        </span>
        <div className="relative mr-3 ml-9 flex-1">
          {yTicks.map((t, i) => (
            <span key={t} className={`${tick} -left-2.5 -translate-x-full -translate-y-1/2`} style={{ top: `${i * 25}%` }}>
              {t}
            </span>
          ))}
          {xTicks.map((t, i) => (
            <span key={t} className={`${tick} top-full mt-2 -translate-x-1/2`} style={{ left: `${i * 17.86}%` }}>
              {t}
            </span>
          ))}
          <Bubbles pick={pick} shown={shown} />
          <Picked pick={pick} />
        </div>
      </div>
      <p className={`mt-8 text-center ${axisTitle}`}>Margin %</p>
      <div className={`mt-3 flex items-center justify-between gap-4 text-[12px] ${muted}`}>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-full border-[1.5px] border-white" />
          Picked scenario
        </span>
        <span className="truncate">Drag on the chart to zoom</span>
      </div>
    </section>
  );
}

function Scenario({ className, pick = picks[0] }: { className: string; pick?: Pick }) {
  return (
    <section className={`flex flex-col gap-4 p-5 ${panel} ${className}`}>
      <div className="-mt-1 -mr-1.5 flex items-center justify-between">
        <span className={`text-[12.5px] ${muted}`}>Current scenario</span>
        <span className={`flex size-8 items-center justify-center ${muted}`}>
          <Icon name="reset" />
        </span>
      </div>
      <div>
        <p className="text-[20px] font-semibold tracking-[-0.02em]">Draft</p>
        <p className={`mt-1 text-[12.5px] tabular-nums ${muted}`}>2 of 2 categories picked</p>
      </div>
      <div>
        <p className={`flex items-baseline gap-2.5 text-[13px] ${muted}`}>
          <span key={pick.margin} className="num-in text-[32px] leading-none font-medium tracking-[-0.02em] text-[#ececec] tabular-nums">
            {pick.margin}
          </span>
          margin · <span key={pick.pct} className="num-in">{pick.pct}</span>
        </p>
        <p className={`mt-2.5 text-[13px] ${muted}`}>
          <span key={pick.sales} className="num-in text-[14.5px] font-medium text-[#ececec] tabular-nums">
            {pick.sales}
          </span>{" "}
          net sales
        </p>
      </div>
      <div className="flex h-1.5 gap-0.5 overflow-hidden rounded opacity-90">
        <span className={`transition-[width] ${glide}`} style={{ width: pick.split, backgroundColor: skincare }} />
        <span className="flex-1" style={{ backgroundColor: lip }} />
      </div>
      <span className={`mt-1 w-full justify-center ${pill}`}>
        Save scenario
        <Icon name="save" />
      </span>
    </section>
  );
}

export function HeroCards() {
  return (
    <div className="relative isolate h-full min-h-[340px] overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_30%_15%,#1d1d20_0%,#111113_50%,#0b0b0c_100%)]">
      <div aria-hidden className={appType}>
        <Explorer className="absolute inset-x-4 top-4 h-[min(360px,calc(100%-32px))] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]" />
        <Scenario className="absolute right-4 bottom-4 w-[216px] shadow-[0_40px_80px_-16px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.04)]" />
      </div>
    </div>
  );
}

const saved = [
  { n: 1, id: "#mix031", best: true, margin: "152k", pct: "42%", sales: "371k", split: "48%", date: "3 Mar" },
  { n: 2, id: "#mix030", best: false, margin: "141k", pct: "45%", sales: "318k", split: "39%", date: "2 Mar" },
] as const;

function SavedCard({ s }: { s: (typeof saved)[number] }) {
  return (
    <section className={`flex flex-col gap-3 p-4 ${panel}`}>
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-[14px] font-semibold">
          <span className={`font-normal tabular-nums ${muted}`}>{s.n}</span>
          {s.id}
          {s.best && <span className="rounded-md bg-[#2f2f2f] px-1.5 py-0.5 text-[11px] font-medium text-[#ececec]/80">Best</span>}
        </p>
        <Icon name="arrow" className={`size-3.5 ${muted}`} />
      </div>
      <p className={`flex items-baseline gap-2 text-[13px] ${muted}`}>
        <span className="text-[26px] leading-none font-medium tracking-[-0.02em] text-[#ececec] tabular-nums">{s.margin}</span>
        margin
      </p>
      <div className="flex h-1.5 gap-0.5 overflow-hidden rounded opacity-90">
        <span style={{ width: s.split, backgroundColor: skincare }} />
        <span className="flex-1" style={{ backgroundColor: lip }} />
      </div>
      <p className={`flex justify-between text-[12px] tabular-nums ${muted}`}>
        <span>{s.date}</span>
        <span>
          {s.sales} net sales · <span className="text-[#ececec]">{s.pct}</span>
        </span>
      </p>
      {s.best && <span className={`h-8 w-full justify-center text-[13px] ${pill}`}>Push live</span>}
    </section>
  );
}

const shots = {
  wide: [590, 408, 1],
  explorer: [745, 300, 1.5],
  current: [489, 640, 1.75],
  saved: [905, 640, 1.6],
} as const;

const reel: { shot: keyof typeof shots; pick: number; hold: number }[] = [
  { shot: "wide", pick: 0, hold: 2600 },
  { shot: "explorer", pick: 0, hold: 1700 },
  { shot: "explorer", pick: 1, hold: 1900 },
  { shot: "explorer", pick: 2, hold: 1900 },
  { shot: "current", pick: 3, hold: 2800 },
  { shot: "saved", pick: 3, hold: 2600 },
];

function camera([x, y, s]: (typeof shots)[keyof typeof shots]) {
  const view = [1180, 860 * 0.95];
  const clamp = (v: number, size: number, full: number) => Math.min(Math.max(v, size / 2 / s), full - size / 2 / s);
  const fx = clamp(x, view[0], 1180);
  const fy = clamp(y, view[1], 860);
  return `translate(${view[0] / 2 - s * fx}px, ${view[1] / 2 - s * fy}px) scale(${s})`;
}

export function ScenarioApp() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0;
    let at = 0;
    const next = () => {
      timer = window.setTimeout(() => {
        at = (at + 1) % reel.length;
        setStep(at);
        next();
      }, reel[at].hold);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting) return;
        setShown(true);
        if (!still) next();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);
  const frameNow = reel[step];
  const pick = picks[frameNow.pick];
  return (
    <div
      ref={ref}
      className="transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(56px) scale(0.96)" }}
    >
      <AppShot shown={0.95} tilt={false}>
        <div className="h-[860px] overflow-hidden rounded-[28px]">
          <div
            className={`origin-top-left transition-transform duration-[1800ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${frame}`}
            style={{ transform: camera(shots[frameNow.shot]) }}
          >
            <Sidebar active="Promo Optimisation" recents={["Which skincare lines should we promote in May?"]} />
            <div className="min-w-0 flex-1 px-8 pt-6">
              <div className="flex items-center gap-3">
                <Icon name="chevron" className={`size-4 rotate-90 ${muted}`} />
                <div>
                  <p className="text-[19px] font-semibold tracking-[-0.01em]">Spring skincare</p>
                  <p className={`text-[12.5px] ${muted}`}>ARE, SAU · 1–7 May</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px]">
                <span className="rounded-full bg-[#2f2f2f] px-3 py-1">All</span>
                {series.map((s) => (
                  <span key={s.name} className="flex items-center gap-1.5 px-2 py-1">
                    <span className="size-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                ))}
              </div>
              <Explorer className="mt-4 h-[340px]" pick={pick.i} shown={shown} />
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4">
                <Scenario className="h-full" pick={pick} />
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] font-semibold">
                      Saved scenarios <span className={`font-normal ${muted}`}>· 2</span>
                    </p>
                    <span className="flex gap-1 text-[12px]">
                      <span className="rounded-lg bg-[#2f2f2f] px-2.5 py-1">Margin</span>
                      <span className={`px-2.5 py-1 ${muted}`}>Margin %</span>
                      <span className={`px-2.5 py-1 ${muted}`}>Net sales</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {saved.map((s) => (
                      <SavedCard key={s.id} s={s} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppShot>
    </div>
  );
}
