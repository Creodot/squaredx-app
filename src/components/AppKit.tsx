import { Mark } from "./art/Stage";

export const appType = "[font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif] text-[#ececec]";
export const frame = `flex h-[860px] overflow-hidden rounded-[28px] border-[1.5px] border-white/15 bg-[#181818] p-2 ${appType}`;
export const muted = "text-[#9a9a9a]";
export const panel = "rounded-[14px] border border-[#2b2b2b] bg-[#222]";
export const pill = "inline-flex h-9 items-center gap-2 rounded-full bg-[#ececec] px-4 text-[13.5px] font-medium text-[#181818]";
export const skincare = "#3987e5";
export const lip = "#d95926";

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
  loader: <path d="M21 12a9 9 0 1 1-6.219-8.56" />,
  layers: (
    <>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  done: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  right: <path d="m9 18 6-6-6-6" />,
  stop: <rect width="14" height="14" x="5" y="5" rx="2" />,
  send: <path d="m5 12 7-7 7 7M12 19V5" />,
  book: (
    <>
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </>
  ),
  copy: (
    <>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
  thumb: <path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = "size-4", stroke = 2 }: { name: IconName; className?: string; stroke?: number }) {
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

export function Sidebar({ active, recents }: { active: string; recents: string[] }) {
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
            className={`flex h-9 items-center gap-3 rounded-[10px] px-2.5 text-[14.5px] ${label === active ? "bg-[oklch(0.31_0_0)]" : ""}`}
          >
            <Icon name={icon} className="size-[17px]" stroke={1.8} />
            {label}
          </span>
        ))}
      </nav>
      <p className={`px-2.5 pt-[22px] pb-1.5 text-[14.5px] leading-5 ${muted}`}>Recents</p>
      {recents.map((r) => (
        <p key={r} className="truncate px-2.5 py-1.5 text-[14.5px] text-[#ececec]/85">
          {r}
        </p>
      ))}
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
