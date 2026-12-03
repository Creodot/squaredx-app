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

// Every figure here is illustrative. None of it is client data.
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

export function PlanningRow({ compact = false }: { compact?: boolean }) {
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
      className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      aria-label="Illustrative planning view"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
        <p className="text-sm text-fg">
          Spring <span className="text-faint">·</span> Beauty{" "}
          <span className="text-faint">·</span>{" "}
          <span className="num text-muted">240 products</span>
        </p>
        <p className="rounded-full border border-warn/40 px-2.5 py-0.5 text-[11px] tracking-wide text-warn uppercase">
          Illustrative figures
        </p>
      </div>

      <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
        <span id={`${id}-label`} className="text-sm text-muted">
          Optimise for
        </span>
        <div
          role="radiogroup"
          aria-labelledby={`${id}-label`}
          onKeyDown={onKey}
          className="inline-flex w-full rounded-full border border-line bg-bg p-1 sm:w-auto"
        >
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
                className={`flex-1 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors sm:flex-none ${
                  active
                    ? "bg-fg font-medium text-bg"
                    : "text-muted hover:text-fg"
                }`}
              >
                {PLANS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" key={objective} className="animate-[fade_240ms_ease-out]">
        <div className="grid gap-6 px-5 pt-7 pb-6 sm:px-6 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
          <p className="flex items-baseline gap-3">
            <span className="num text-[3.5rem] leading-none font-normal tracking-[-0.04em] text-fg sm:text-[4.25rem]">
              {plan.count}
            </span>
            <span className="max-w-[9rem] text-[15px] leading-snug text-muted">
              products worth promoting
            </span>
          </p>
          <div className="space-y-1.5 md:pb-2">
            <p className="num text-[15px] text-fg">{plan.split}</p>
            <p className="text-[15px] text-muted">{plan.dropped}</p>
          </div>
        </div>

        <div className="mx-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line py-5 sm:mx-6">
          <span className="text-lg text-muted">{plan.outcomeLead}</span>
          <span className="num text-[2.5rem] leading-none tracking-[-0.03em] text-accent sm:text-[3.25rem]">
            {plan.outcomeFigure}
          </span>
          <span className="text-lg text-muted">{plan.outcomeTail}</span>
        </div>

        {!compact && (
          <div className="border-t border-line">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Recommended promotions against last spring, optimised for {plan.label.toLowerCase()}
              </caption>
              <thead className="text-xs text-faint">
                <tr>
                  <th scope="col" className="px-5 py-3 font-normal sm:px-6">Product</th>
                  <th scope="col" className="hidden px-3 py-3 font-normal md:table-cell">Markets</th>
                  <th scope="col" className="hidden px-3 py-3 font-normal sm:table-cell">Mechanic</th>
                  <th scope="col" className="px-3 py-3 text-right font-normal">Last spring</th>
                  <th scope="col" className="px-3 py-3 text-right font-normal">Run</th>
                  <th scope="col" className="px-5 py-3 text-right font-normal sm:px-6">Effect</th>
                </tr>
              </thead>
              <tbody>
                {plan.rows.map((r) => (
                  <tr key={r.product} className="border-t border-line">
                    <th scope="row" className={`px-5 py-3.5 font-normal sm:px-6 ${r.dropped ? "text-faint line-through decoration-faint" : "text-fg"}`}>
                      {r.product}
                    </th>
                    <td className="num hidden px-3 py-3.5 text-muted md:table-cell">{r.markets}</td>
                    <td className="hidden px-3 py-3.5 text-muted sm:table-cell">{r.mechanic}</td>
                    <td className="num px-3 py-3.5 text-right text-faint">{r.last}</td>
                    <td className="num px-3 py-3.5 text-right text-fg">{r.depth}</td>
                    <td className={`num px-5 py-3.5 text-right sm:px-6 ${r.dropped ? "text-faint" : "text-accent"}`}>
                      {r.effect}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <td colSpan={6} className="px-5 py-3 text-xs text-faint sm:px-6">
                    {plan.more}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-line px-5 py-4 sm:px-6">
          <button
            type="button"
            aria-expanded={showWorking}
            aria-controls={`${id}-working`}
            onClick={() => setShowWorking((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-fg transition-colors hover:border-fg"
          >
            {showWorking ? "Hide the working" : "See the working"}
            <svg aria-hidden viewBox="0 0 16 16" className={`size-3 transition-transform ${showWorking ? "rotate-180" : ""}`}>
              <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
          <dl id={`${id}-working`} hidden={!showWorking} className="mt-4 divide-y divide-line rounded-xl border border-line bg-bg">
            {plan.working.map((w, i) => {
              const isTotal = i === plan.working.length - 1;
              return (
                <div
                  key={w.label}
                  className={`flex items-baseline justify-between gap-4 px-4 py-3 text-sm ${isTotal ? "text-fg" : "text-muted"}`}
                >
                  <dt>{w.label}</dt>
                  <dd className={`num ${isTotal ? "text-accent" : "text-fg"}`}>{w.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      <figcaption className="sr-only">
        An illustrative planning view. Choose what the season is for and the recommended plan changes. Figures are not client data.
      </figcaption>
    </figure>
  );
}
