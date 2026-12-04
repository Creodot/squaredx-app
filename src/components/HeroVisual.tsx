import { Mark } from "./art/Stage";
import { FitScale } from "./FitScale";

const appType = "[font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif] text-[#ececec]";
const muted = "text-[#9a9a9a]";
const panel = "rounded-[14px] border border-[#2b2b2b] bg-[#222]";
const pill = "inline-flex h-9 items-center gap-2 rounded-full bg-[#ececec] px-4 text-[13.5px] font-medium text-[#181818]";
const skincare = "#3987e5";
const lip = "#d95926";

const icons = {
  pen: (
    <>
      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
    </>
  ),
  dashboard: (
    <>
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </>
  ),
  radio: (
    <>
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
      <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
      <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
    </>
  ),
  flask: (
    <>
      <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  panel: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  arrow: (
    <>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  ),
  reset: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  save: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  filter: <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  board: (
    <>
      <rect width="5" height="18" x="3" y="3" rx="1.5" />
      <rect width="5" height="12" x="10" y="3" rx="1.5" />
      <rect width="5" height="15" x="17" y="3" rx="1.5" />
    </>
  ),
  calendar: (
    <>
      <path d="M8 2v4M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
};

type IconName = keyof typeof icons;

function Icon({ name, className = "size-4", stroke = 2 }: { name: IconName; className?: string; stroke?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {icons[name]}
    </svg>
  );
}

const nav: [IconName, string][] = [
  ["pen", "New chat"],
  ["dashboard", "Dashboard"],
  ["radio", "Live Campaigns"],
  ["flask", "Promo Optimisation"],
];

function Sidebar() {
  return (
    <aside className="flex w-[280px] shrink-0 flex-col rounded-2xl border border-[oklch(0.275_0_0)] bg-[oklch(0.244_0_0)] px-2.5">
      <div className="flex items-center gap-0.5 pt-4 pr-1 pb-2.5 pl-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="flex size-[26px] items-center justify-center rounded-[7px] bg-[#ececec] text-[#181818]">
            <Mark className="w-[15px]" />
          </span>
          <span className="text-[15px] leading-6 font-semibold tracking-[-0.01em]">Squared X</span>
          <Icon name="chevron" className={`size-3.5 ${muted}`} />
        </div>
        {(["search", "panel"] as const).map((n) => (
          <span key={n} className={`flex size-8 items-center justify-center ${muted}`}>
            <Icon name={n} className="size-[17px]" stroke={1.8} />
          </span>
        ))}
      </div>
      <nav className="flex flex-col gap-px">
        {nav.map(([icon, label]) => (
          <span
            key={label}
            className={`flex h-9 items-center gap-3 rounded-[10px] px-2.5 text-[14.5px] ${icon === "flask" ? "bg-[oklch(0.31_0_0)]" : ""}`}
          >
            <Icon name={icon} className="size-[17px]" stroke={1.8} />
            {label}
          </span>
        ))}
      </nav>
      <p className={`px-2.5 pt-[22px] pb-1.5 text-[14.5px] leading-5 ${muted}`}>Recents</p>
      <p className="truncate px-2.5 py-1.5 text-[14.5px] text-[#ececec]/85">Which skincare lines should we promote in May?</p>
      <div className="flex-1" />
      <div className="flex items-center gap-2.5 pt-2.5 pr-1 pb-3.5 pl-2.5">
        <span className="flex size-[26px] items-center justify-center rounded-full bg-[#ececec] text-[10px] font-semibold text-[#181818]">
          A
        </span>
        <span className="flex-1 truncate text-[14.5px] text-[#ececec]/85">Alex Morgan</span>
        <span className="relative flex h-8 w-[60px] items-center justify-between rounded-full bg-[#2f2f2f] px-2">
          <span className="absolute top-[3px] right-[3px] size-[26px] rounded-full bg-[#3a3a3a] shadow-[0_1px_3px_rgb(0_0_0/0.5)]" />
          <Icon name="sun" className={`relative size-4 ${muted}`} />
          <Icon name="moon" className="relative size-4" />
        </span>
      </div>
    </aside>
  );
}

type Campaign = { name: string; dates: string; saved: number; countries: string[]; margin?: [string, string] };

const columns: { label: string; dot: string; campaigns: Campaign[] }[] = [
  {
    label: "Draft",
    dot: "border-[1.5px] border-[#9a9a9a]/70",
    campaigns: [
      { name: "SPF launch", dates: "12 May – 18 May", saved: 2, countries: ["ARE", "SAU"] },
      { name: "Night care", dates: "19 May – 25 May", saved: 1, countries: ["GBR"] },
    ],
  },
  {
    label: "Live",
    dot: "bg-emerald-500",
    campaigns: [
      { name: "Spring skincare", dates: "1 May – 7 May", saved: 2, countries: ["ARE", "SAU"], margin: ["121k", "46%"] },
      { name: "Lip edit", dates: "3 May – 9 May", saved: 2, countries: ["GBR"], margin: ["98k", "44%"] },
    ],
  },
  {
    label: "Completed",
    dot: "bg-[#9a9a9a]",
    campaigns: [
      { name: "Gifting edit", dates: "13 Apr – 19 Apr", saved: 3, countries: ["ARE", "SAU", "GBR"], margin: ["138k", "47%"] },
      { name: "Body care reset", dates: "30 Mar – 5 Apr", saved: 2, countries: ["SAU"], margin: ["142k", "45%"] },
    ],
  },
];

function CampaignCard({ c }: { c: Campaign }) {
  return (
    <div className={`relative p-4 ${panel}`}>
      <span className={`absolute top-2.5 right-2.5 flex size-8 items-center justify-center ${muted}`}>
        <Icon name="arrow" />
      </span>
      <p className="truncate pr-10 text-[14.5px] font-medium">{c.name}</p>
      <p className={`mt-0.5 text-[12.5px] ${muted}`}>
        {c.dates} · 7 days · {c.saved} saved
      </p>
      <div className="mt-3.5 flex items-center justify-between gap-3">
        <span className="flex gap-1">
          {c.countries.map((x) => (
            <span
              key={x}
              className="flex h-[22px] items-center rounded-md bg-[#2f2f2f] px-1.5 text-[11.5px] font-medium tracking-wide text-[#ececec]/75"
            >
              {x}
            </span>
          ))}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[#ececec]/80">
          <span className="flex gap-[3px]">
            {[skincare, lip].map((color) => (
              <span key={color} className="size-[7px] rounded-full" style={{ backgroundColor: color }} />
            ))}
          </span>
          2
        </span>
      </div>
      {c.margin && (
        <div className="mt-3.5 flex items-baseline gap-2 border-t border-[#2b2b2b] pt-3">
          <span className="text-[20px] leading-none font-medium tracking-[-0.02em] tabular-nums">{c.margin[0]}</span>
          <span className={`text-[12.5px] ${muted}`}>expected margin · {c.margin[1]}</span>
        </div>
      )}
    </div>
  );
}

function Board() {
  return (
    <div className="min-w-0 flex-1 pt-5 pr-6 pl-8">
      <div className="flex items-center justify-between gap-4 pb-5">
        <div>
          <h2 className="text-[22px] font-semibold tracking-[-0.02em]">Promo Optimisation</h2>
          <p className={`mt-1 text-[13.5px] ${muted}`}>6 campaigns · 2 drafts, 2 live, 2 completed</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-0.5">
            {(["list", "board", "calendar"] as const).map((v) => (
              <span
                key={v}
                className={`flex h-8 items-center gap-2 rounded-[10px] px-3 text-[13.5px] capitalize ${v === "board" ? "bg-[#303030]" : muted}`}
              >
                <Icon name={v} className="size-3.5" />
                {v}
              </span>
            ))}
          </div>
          <span className={pill}>
            <Icon name="plus" />
            New campaign
          </span>
        </div>
      </div>
      <div className="flex justify-end pb-4">
        <span className={`flex h-9 w-[260px] items-center gap-2.5 rounded-[10px] bg-[#2f2f2f] px-3 text-[13.5px] ${muted}`}>
          <Icon name="search" />
          Search campaigns
        </span>
      </div>
      <div className="grid grid-cols-3 items-start gap-4">
        {columns.map((col) => (
          <div key={col.label} className="flex min-w-0 flex-col gap-2.5">
            <div className="flex h-8 items-center gap-2 px-1">
              <span className={`size-[7px] rounded-full ${col.dot}`} />
              <span className="text-[14px] font-medium">{col.label}</span>
              <span className={`flex-1 text-[13px] tabular-nums ${muted}`}>{col.campaigns.length}</span>
              {col.label === "Draft" && <Icon name="plus" className={`mr-1.5 size-4 ${muted}`} />}
            </div>
            {col.campaigns.map((c) => (
              <CampaignCard key={c.name} c={c} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroApp() {
  return (
    <div aria-hidden className="relative overflow-y-clip">
      <FitScale width={1180} height={860} shown={0.68}>
        <div
          className={`flex h-[860px] overflow-hidden rounded-[28px] border-[1.5px] border-white/15 bg-[#181818] p-2 ${appType}`}
        >
          <Sidebar />
          <Board />
        </div>
      </FitScale>
      <div className="pointer-events-none absolute -inset-x-5 bottom-0 h-2/5 sm:-inset-x-8 bg-[linear-gradient(to_bottom,transparent,#0b0b0c_90%)]" />
    </div>
  );
}

const xs = [10.7, 17.1, 25.7, 32.1, 40.7, 47.1, 55.7, 62.1, 70.7, 77.1, 85.7, 92.1];
const radii = [10, 10, 9, 9, 8, 8, 6.5, 6.5, 5, 5, 3.5, 3.5];
const picked = 3;
const series = [
  { name: "SKINCARE", color: skincare, ys: [58.4, 50.7, 56, 49, 57, 50.8, 61.6, 56.1, 69.6, 64.9, 81.2, 77.2] },
  { name: "LIP", color: lip, ys: [31.1, 21.9, 28.1, 19.8, 29.4, 22, 34.8, 28.3, 44.4, 38.8, 58.3, 53.5] },
];
const xTicks = ["30%", "35%", "40%", "45%", "50%", "55%"];
const yTicks = ["80k", "70k", "60k", "50k", "40k"];
const tick = "absolute text-[11px] text-[#898781] tabular-nums";
const axisTitle = "text-[12px] font-medium text-[#898781]";

function Bubbles() {
  return (
    <svg className="absolute inset-0 size-full overflow-visible">
      <rect width="100%" height="100%" fill="none" stroke="#2c2c2a" />
      {yTicks.map((t, i) => (
        <line key={t} x1="0" x2="100%" y1={`${i * 25}%`} y2={`${i * 25}%`} stroke="#2c2c2a" />
      ))}
      {xTicks.map((t, i) => (
        <line key={t} x1={`${i * 17.86}%`} x2={`${i * 17.86}%`} y1="0" y2="100%" stroke="#2c2c2a" />
      ))}
      {series.map((s) =>
        s.ys.map((y, i) => (
          <circle
            key={`${s.name}${i}`}
            cx={`${xs[i]}%`}
            cy={`${y}%`}
            r={radii[i]}
            fill={s.color}
            fillOpacity={i === picked ? 0.85 : 0.5}
            stroke={i === picked ? "#fff" : s.color}
            strokeOpacity={i === picked ? 1 : 0.9}
            strokeWidth={i === picked ? 1.5 : 1}
          />
        )),
      )}
      {series.map((s) => (
        <text
          key={s.name}
          x={`${xs[picked]}%`}
          y={`${s.ys[picked]}%`}
          dx={-radii[picked] - 6}
          dy="0.35em"
          textAnchor="end"
          fill={s.color}
          stroke="#222"
          strokeWidth={3}
          paintOrder="stroke"
          className="text-[12px] font-semibold"
        >
          {s.name}
        </text>
      ))}
    </svg>
  );
}

function Explorer({ className }: { className: string }) {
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
          <Bubbles />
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

function Scenario({ className }: { className: string }) {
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
          <span className="text-[32px] leading-none font-medium tracking-[-0.02em] text-[#ececec] tabular-nums">148k</span>
          margin · 41%
        </p>
        <p className={`mt-2.5 text-[13px] ${muted}`}>
          <span className="text-[14.5px] font-medium text-[#ececec] tabular-nums">362k</span> net sales
        </p>
      </div>
      <div className="flex h-1.5 gap-0.5 overflow-hidden rounded opacity-90">
        <span className="w-[46%]" style={{ backgroundColor: skincare }} />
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

export function ScenarioPage() {
  return (
    <div aria-hidden className={`overflow-hidden rounded-[22px] border-[1.5px] border-white/15 bg-[#181818] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)] sm:p-6 ${appType}`}>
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
      <Explorer className="mt-4 h-[300px] sm:h-[340px]" />
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Scenario className="h-full" />
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold">
              Saved scenarios <span className={`font-normal ${muted}`}>· 2</span>
            </p>
            <span className="flex gap-1 text-[12px]">
              <span className="rounded-lg bg-[#2f2f2f] px-2.5 py-1">Margin</span>
              <span className={`px-2.5 py-1 ${muted}`}>Margin %</span>
              <span className={`hidden px-2.5 py-1 sm:inline ${muted}`}>Net sales</span>
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {saved.map((s) => (
              <SavedCard key={s.id} s={s} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
