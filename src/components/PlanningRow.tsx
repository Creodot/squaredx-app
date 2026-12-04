"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

type Objective = "revenue" | "margin" | "stock";

type Row = {
  product: string;
  markets: string;
  mechanic: string;
  depth: string;
  last: string;
  effect: string;
  dropped?: boolean;
};

type Plan = {
  label: string;
  count: number;
  split: string;
  dropped: string;
  outcomeLead: string;
  outcomeFigure: string;
  outcomeTail: string;
  rows: Row[];
  more: string;
  working: { label: string; value: string }[];
};

const PLANS: Record<Objective, Plan> = {
  revenue: {
    label: "Revenue",
    count: 31,
    split: "14 at 30%, 11 at 40%, 6 at 50%.",
    dropped: "Two of last spring's lines dropped.",
    outcomeLead: "Revenue",
    outcomeFigure: "£2.6M",
    outcomeTail: "above last spring's plan.",
    rows: [
      { product: "Hydrating serum 30ml", markets: "UK · AE · SA", mechanic: "% off", depth: "40%", last: "50%", effect: "+£410k" },
      { product: "Matte lipstick range", markets: "UK · AE", mechanic: "3 for 2", depth: "33%", last: "50%", effect: "+£280k" },
      { product: "SPF 50 face fluid", markets: "AE · SA", mechanic: "% off", depth: "50%", last: "40%", effect: "+£190k" },
    ],
    more: "+28 more products",
    working: [
      { label: "What would have sold anyway", value: "£14.8M" },
      { label: "Extra sales at the chosen depths", value: "+£3.1M" },
      { label: "Sales pulled forward from next month", value: "−£0.5M" },
      { label: "Better than last spring's plan", value: "£2.6M" },
    ],
  },
  margin: {
    label: "Margin",
    count: 18,
    split: "12 at 30%, 6 at 40%.",
    dropped: "Four of last spring's lines dropped.",
    outcomeLead: "Margin",
    outcomeFigure: "£840k",
    outcomeTail: "better than last spring's plan.",
    rows: [
      { product: "Hydrating serum 30ml", markets: "UK · AE · SA", mechanic: "% off", depth: "30%", last: "50%", effect: "+£112k" },
      { product: "SPF 50 face fluid", markets: "AE · SA", mechanic: "% off", depth: "40%", last: "40%", effect: "+£64k" },
      { product: "Matte lipstick range", markets: "UK · AE", mechanic: "—", depth: "—", last: "50%", effect: "Dropped", dropped: true },
    ],
    more: "+15 more products",
    working: [
      { label: "What would have sold anyway", value: "£6.2M" },
      { label: "Margin from the extra volume", value: "+£1.12M" },
      { label: "Margin given away on discount", value: "−£0.28M" },
      { label: "Better than last spring's plan", value: "£840k" },
    ],
  },
  stock: {
    label: "Clear stock",
    count: 24,
    split: "16 at 40%, 8 on 3 for 2.",
    dropped: "Six of last spring's lines dropped.",
    outcomeLead: "Clears",
    outcomeFigure: "92%",
    outcomeTail: "of aged stock by week six.",
    rows: [
      { product: "Night repair cream 50ml", markets: "UK · AE", mechanic: "% off", depth: "40%", last: "20%", effect: "−4,100 units" },
      { product: "Tinted balm, autumn shades", markets: "AE · SA", mechanic: "3 for 2", depth: "33%", last: "—", effect: "−3,600 units" },
      { product: "Hydrating serum 30ml", markets: "UK · AE · SA", mechanic: "—", depth: "—", last: "50%", effect: "Dropped", dropped: true },
    ],
    more: "+21 more products",
    working: [
      { label: "Aged units at the start", value: "18,400" },
      { label: "Expected to clear at the chosen depths", value: "16,900" },
      { label: "Left at week six", value: "1,500" },
      { label: "Cleared", value: "92%" },
    ],
  },
};

const ORDER: Objective[] = ["revenue", "margin", "stock"];

const DOTS = ["#3987e5", "#d95926", "#199e70"];

const CARD = "rounded-[14px] border border-[#2b2b2b] bg-[#222222]";

function pill(active: boolean): string {
  const state = active ? "bg-[#303030] text-[#ececec]" : "text-[#9a9a9a] hover:bg-[#303030]/60 hover:text-[#ececec]";
  return `inline-flex h-8 items-center gap-1.5 rounded-[10px] px-3 text-[13.5px] whitespace-nowrap transition-colors ${state}`;
}

function DepthBar({ depth }: { depth: string }) {
  const value = Number.parseFloat(depth);
  if (Number.isNaN(value)) return null;
  return (
    <span aria-hidden className="hidden h-1.5 w-10 overflow-hidden rounded-full bg-[#2f2f2f] sm:block">
      <span className="block h-full rounded-full bg-[#3987e5]" style={{ width: `${value}%` }} />
    </span>
  );
}

export function PlanningRow() {
  const [objective, setObjective] = useState<Objective>("margin");
  const [showWorking, setShowWorking] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const plan = PLANS[objective];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = ORDER.indexOf(objective);
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % ORDER.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i + ORDER.length - 1) % ORDER.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ORDER.length - 1;
    else return;
    e.preventDefault();
    setObjective(ORDER[next]);
    refs.current[next]?.focus();
  }

  return (
    <figure
      className="overflow-hidden rounded-[20px] border border-[#2b2b2b] bg-[#181818] p-3 text-[#ececec] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(0,0,0,0.4)] [font-family:-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] sm:p-6"
      aria-label="Illustrative planning view"
    >
      <div className="flex items-start gap-2 px-1 pt-1">
        <span aria-hidden className="-ml-1 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg text-[#9a9a9a]">
          <svg viewBox="0 0 16 16" className="size-4">
            <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <div>
            <p className="text-[22px] leading-tight font-semibold tracking-[-0.02em]">Spring</p>
            <p className="mt-1 text-[13.5px] whitespace-nowrap text-[#9a9a9a] tabular-nums">Beauty · 240 products</p>
          </div>
          <p className="mt-1 rounded-full border border-warn/30 bg-warn/15 px-2.5 py-0.5 text-[10px] font-semibold text-warn">
            Illustrative figures
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span id={`${id}-label`} className="px-1 text-[13px] text-[#9a9a9a]">
          Optimise for
        </span>
        <div role="radiogroup" aria-labelledby={`${id}-label`} onKeyDown={onKey} className="flex items-center gap-0.5">
          {ORDER.map((key, i) => {
            const active = key === objective;
            return (
              <button
                key={key}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setObjective(key)}
                className={pill(active)}
              >
                {PLANS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {plan.count} products worth promoting. {plan.split}
      </p>
      <div
        key={objective}
        className="mt-4 grid animate-[fade_240ms_ease-out] gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_280px]"
      >
        <section className={`flex flex-col gap-5 p-5 lg:col-start-2 lg:row-start-1 ${CARD}`}>
          <div>
            <p className="flex items-baseline gap-2.5">
              <span className="text-[32px] leading-none font-medium tracking-[-0.02em] tabular-nums">{plan.count}</span>
              <span className="text-[13px] text-[#9a9a9a]">products worth promoting</span>
            </p>
            <p className="mt-2.5 text-[14.5px] font-medium tabular-nums">{plan.split}</p>
            <p className="mt-1 text-[13px] text-[#9a9a9a]">{plan.dropped}</p>
          </div>

          <div className="border-t border-[#2b2b2b] pt-5">
            <p className="text-[12.5px] text-[#9a9a9a]">{plan.outcomeLead}</p>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-[32px] leading-none font-medium tracking-[-0.02em] tabular-nums">{plan.outcomeFigure}</span>
              <span className="text-[13px] text-[#9a9a9a]">{plan.outcomeTail}</span>
            </p>
          </div>

          <div className="flex-1" />

          <button
            type="button"
            aria-expanded={showWorking}
            aria-controls={`${id}-working`}
            onClick={() => setShowWorking((v) => !v)}
            className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[#ececec] px-4 text-[13.5px] font-medium text-[#181818] transition-opacity hover:opacity-90"
          >
            {showWorking ? "Hide the working" : "See the working"}
            <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 transition-transform ${showWorking ? "rotate-180" : ""}`}>
              <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </section>

        <div className={`min-w-0 px-3 pt-1 pb-2 sm:px-5 lg:col-start-1 lg:row-start-1 ${CARD}`}>
          <table className="w-full text-left text-[13.5px]">
            <caption className="sr-only">
              Recommended promotions against last spring, optimised for {plan.label.toLowerCase()}
            </caption>
            <thead className="text-[12.5px] text-[#9a9a9a] sm:whitespace-nowrap">
              <tr>
                <th scope="col" className="py-3 pr-1.5 font-normal sm:pr-2">Product</th>
                <th scope="col" className="hidden px-2 py-3 font-normal sm:table-cell">Mechanic</th>
                <th scope="col" className="hidden px-2 py-3 text-right font-normal sm:table-cell">Last spring</th>
                <th scope="col" className="px-1.5 py-3 text-right font-normal sm:px-2">Run</th>
                <th scope="col" className="py-3 pl-1.5 text-right font-normal sm:pl-2">Effect</th>
              </tr>
            </thead>
            <tbody>
              {plan.rows.map((r, i) => (
                <tr key={r.product} className="border-t border-[#2b2b2b] align-top">
                  <th scope="row" className="py-3.5 pr-1.5 font-normal sm:pr-2">
                    <span className="flex items-start gap-2">
                      <span aria-hidden className="mt-[5px] size-2 shrink-0 rounded-full" style={{ backgroundColor: DOTS[i % DOTS.length], opacity: r.dropped ? 0.35 : 1 }} />
                      <span className={`font-medium ${r.dropped ? "text-[#9a9a9a] line-through decoration-[#9a9a9a]" : ""}`}>{r.product}</span>
                    </span>
                    <span className="mt-2 ml-4 flex flex-wrap gap-1">
                      {r.markets.split(" · ").map((m) => (
                        <span key={m} className="inline-flex h-[22px] items-center rounded-md bg-[#2f2f2f] px-1.5 text-[11.5px] font-medium tracking-wide text-[#ececec]/75">
                          {m}
                        </span>
                      ))}
                      <span className="inline-flex h-[22px] items-center px-1 text-[11.5px] font-normal text-[#9a9a9a] tabular-nums sm:hidden">
                        Last spring {r.last}
                      </span>
                    </span>
                  </th>
                  <td className="hidden px-2 py-3.5 text-[#9a9a9a] sm:table-cell">{r.mechanic}</td>
                  <td className="hidden px-2 py-3.5 text-right text-[#9a9a9a] tabular-nums sm:table-cell">{r.last}</td>
                  <td className="px-1.5 py-3.5 text-right tabular-nums sm:px-2">
                    <span className="inline-flex items-center gap-2">
                      <DepthBar depth={r.depth} />
                      {r.depth}
                    </span>
                  </td>
                  <td className="py-3.5 pl-1.5 text-right whitespace-nowrap tabular-nums sm:pl-2">
                    {r.dropped ? (
                      <span className="inline-flex items-center rounded-full border border-[#2b2b2b] bg-[#2f2f2f] px-2.5 py-0.5 text-[10px] font-semibold text-[#9a9a9a]">
                        {r.effect}
                      </span>
                    ) : (
                      <span className="font-medium">{r.effect}</span>
                    )}
                  </td>
                </tr>
              ))}
              <tr className="border-t border-[#2b2b2b]">
                <td colSpan={5} className="py-3 text-[12.5px] text-[#9a9a9a]">
                  {plan.more}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <dl
          id={`${id}-working`}
          hidden={!showWorking}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-2 lg:grid-cols-4"
        >
          {plan.working.map((w, i) => {
            const isTotal = i === plan.working.length - 1;
            return (
              <div key={w.label} className={`flex flex-col gap-4 p-4 ${CARD}`}>
                <dt className="flex items-start gap-2 text-[12.5px] text-[#9a9a9a]">
                  <span className="tabular-nums">{i + 1}</span>
                  <span className={isTotal ? "text-[#ececec]" : ""}>{w.label}</span>
                </dt>
                <dd className="mt-auto flex items-center gap-2 text-[22px] leading-none font-medium tracking-[-0.02em] tabular-nums">
                  {isTotal && <span aria-hidden className="size-[7px] rounded-full bg-emerald-500" />}
                  {w.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      <figcaption className="sr-only">
        An illustrative planning view. Choose what the season is for and the recommended plan changes. Figures are not client data.
      </figcaption>
    </figure>
  );
}
