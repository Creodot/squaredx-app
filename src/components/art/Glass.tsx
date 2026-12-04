import type { ReactNode } from "react";
import { logoMark } from "@/lib/logo-svg";

export const ink = {
  fg: "#ececec",
  soft: "#cfcfcf",
  muted: "#9a9a9a",
  faint: "#6e6e6e",
  edge: "rgba(255,255,255,0.12)",
  edgeSoft: "rgba(255,255,255,0.07)",
  warn: "#d95926",
} as const;

export const io = "cubic-bezier(.65,0,.35,1)";
export const out = "cubic-bezier(.16,1,.3,1)";

export const products = ["Hydrating serum 30ml", "Matte lipstick range", "SPF 50 face fluid", "Night cream 50ml"] as const;

const appFont = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const icons = {
  tag: "M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4zM7.5 7.5h.01",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  bars: "M3 3v18h18M8 17v-4M13 17V9M18 17v-7",
  trend: "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  percent: "M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  bag: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  check: "M20 6L9 17l-5-5",
  layers: "M12 2L2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  wave: "M2 12c3-6 6-6 9 0s6 6 9 0",
  database: "M12 8c5 0 9-1.3 9-3s-4-3-9-3-9 1.3-9 3 4 3 9 3zM3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3",
  lock: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
  down: "M12 5v14M19 12l-7 7-7-7",
  box: "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  message: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
} as const;

type IconName = keyof typeof icons;

export function Icon({ name, x, y, size = 14 }: { name: IconName; x: number; y: number; size?: number }) {
  return (
    <path
      d={icons[name]}
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}
      fill="none"
      stroke={ink.soft}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const falloff = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1];

function glowStops(peak: number) {
  return falloff.map((t) => <stop key={t} offset={t} stopColor="#ffffff" stopOpacity={peak * Math.exp(-5 * t * t) * (1 - t)} />);
}

export function Scene({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="block h-auto w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}-card`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#2a2a2a" />
          <stop offset="0.45" stopColor="#222222" />
          <stop offset="1" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id={`${id}-hi`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#363636" />
          <stop offset="0.45" stopColor="#2b2b2b" />
          <stop offset="1" stopColor="#1f1f1f" />
        </linearGradient>
        <radialGradient id={`${id}-node`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#3a3a3a" />
          <stop offset="0.5" stopColor="#222222" />
          <stop offset="1" stopColor="#141414" />
        </radialGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.09" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.035" />
        </linearGradient>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix values="1.6 0 0 0 -0.3 1.6 0 0 0 -0.3 1.6 0 0 0 -0.3 0 0 0 0 1" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          {glowStops(0.34)}
        </radialGradient>
        <radialGradient id={`${id}-spot`}>
          {glowStops(0.7)}
        </radialGradient>
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-50%" y="-50%" width="200%" height="220%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>
      {children}
    </svg>
  );
}

export function Grain({ id, cx, cy, r }: { id: string; cx: number; cy: number; r: number }) {
  return <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-sheen)`} filter={`url(#${id}-grain)`} />;
}

export function Card({
  id,
  x,
  y,
  w,
  h,
  r = 14,
  hi = false,
  dim = false,
  rotate = 0,
  children,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  hi?: boolean;
  dim?: boolean;
  rotate?: number;
  children?: ReactNode;
}) {
  return (
    <g
      transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}
      opacity={dim ? 0.38 : 1}
      filter={`url(#${id}-shadow)`}
    >
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-${hi ? "hi" : "card"})`} stroke={hi ? "rgba(255,255,255,0.28)" : ink.edge} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-sheen)`} filter={`url(#${id}-grain)`} />
      <path d={`M${x + r} ${y + 0.5}H${x + w - r}`} stroke={`url(#${id}-edge)`} strokeOpacity={hi ? 0.45 : 0.2} />
      {children}
    </g>
  );
}

export function Node({ id, cx, cy, r = 24 }: { id: string; cx: number; cy: number; r?: number }) {
  const s = (r * 0.9) / 64;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 3.4} fill={`url(#${id}-glow)`} />
      <circle cx={cx} cy={cy} r={r + 7} fill="none" stroke={ink.edgeSoft} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-node)`} stroke="rgba(255,255,255,0.22)" filter={`url(#${id}-shadow)`} />
      <Grain id={id} cx={cx} cy={cy} r={r} />
      <path d={logoMark} fill={ink.fg} transform={`translate(${cx - 32 * s - 357 * s} ${cy - 24.25 * s - 20.75 * s}) scale(${s})`} />
    </g>
  );
}

export function Mark({ x, y, size = 10 }: { x: number; y: number; size?: number }) {
  const s = size / 64;
  return <path d={logoMark} fill={ink.fg} transform={`translate(${x - 357 * s} ${y - 20.75 * s}) scale(${s})`} />;
}

export function Bubble({ id, cx, cy, icon, r = 18, label }: { id: string; cx: number; cy: number; icon: IconName; r?: number; label?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-node)`} stroke={ink.edge} filter={`url(#${id}-shadow)`} />
      <Grain id={id} cx={cx} cy={cy} r={r} />
      <Icon name={icon} x={cx} y={cy} size={r * 0.8} />
      {label && (
        <Text x={cx} y={cy + r + 14} size={8.5} color={ink.faint} anchor="middle">
          {label}
        </Text>
      )}
    </g>
  );
}

export function Pill({
  x,
  y,
  text,
  icon,
  dot,
}: {
  x: number;
  y: number;
  text: string;
  icon?: IconName;
  dot?: string;
}) {
  const lead = icon || dot ? 20 : 10;
  const w = lead + text.length * 5.3 + 11;
  return (
    <g>
      <rect x={x} y={y} width={w} height={22} rx={11} fill="#2f2f2f" stroke={ink.edge} />
      {icon && <Icon name={icon} x={x + 12} y={y + 11} size={10} />}
      {dot && <circle cx={x + 12} cy={y + 11} r={2.6} fill={dot} />}
      <Text x={x + lead} y={y + 14.5} size={9.5} color={ink.soft}>
        {text}
      </Text>
    </g>
  );
}

export function Text({
  x,
  y,
  size = 10,
  color = ink.fg,
  weight = 400,
  anchor = "start",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontFamily={appFont} fontWeight={weight} textAnchor={anchor} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

export function Label({ x, y, children, anchor = "start" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <Text x={x} y={y} size={7.5} color={ink.faint} anchor={anchor}>
      {children}
    </Text>
  );
}

export function Dashed({ d, opacity = 0.3 }: { d: string; opacity?: number }) {
  return <path d={d} fill="none" stroke="#ffffff" strokeOpacity={opacity} strokeDasharray="3 4" />;
}

export function Glow({ id, cx, cy, r = 3.5 }: { id: string; cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 5} fill={`url(#${id}-spot)`} />
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" />
    </g>
  );
}

export function Spark({ id, x, y, w, h, values }: { id: string; x: number; y: number; w: number; h: number; values: number[] }) {
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => `${x + i * step},${y + h - v * h}`);
  return (
    <g>
      <path d={`M${x},${y + h} L${pts.join(" L")} L${x + w},${y + h} Z`} fill={`url(#${id}-area)`} />
      <polyline points={pts.join(" ")} fill="none" stroke={ink.soft} strokeWidth={1.2} strokeLinejoin="round" />
    </g>
  );
}

export function Rule({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return <path d={`M${x1} ${y}H${x2}`} stroke={ink.edgeSoft} />;
}
