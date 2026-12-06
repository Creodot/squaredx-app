"use client";

import { useNear } from "../useNear";

const size = 18;
const step = 26;
const cols = 64;
const rows = 34;
const width = cols * step;
const height = rows * step;
const windows = [
  [11, 16],
  [33, 37],
  [47, 50],
];

function noise(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function cellOpacity(lit: boolean, v: number): number {
  if (lit) return v > 0.35 ? 0.16 + v * 0.22 : 0.06;
  return v > 0.82 ? 0.07 : 0.03;
}

function twinkle(lit: boolean, t: number) {
  if (lit && t > 0.55) return { peak: 0.62, duration: 3 + t * 3 };
  if (!lit && t > 0.86) return { peak: 0.22, duration: 4 + t * 4 };
  return null;
}

const all = Array.from({ length: cols * rows }, (_, i) => {
  const c = Math.floor(i / rows);
  const v = noise(i + 1);
  const lit = windows.some(([a, b]) => c >= a && c <= b);
  return { i, x: c * step, y: (i % rows) * step, base: cellOpacity(lit, v), flash: twinkle(lit, noise(i + 101)) };
});

const cells = all.flatMap(({ i, x, y, base, flash }) =>
  flash
    ? [
        {
          x,
          y,
          opacity: flash.peak,
          style: {
            opacity: base / flash.peak,
            animationDuration: `${flash.duration.toFixed(2)}s`,
            animationDelay: `${(-noise(i + 7) * flash.duration).toFixed(2)}s`,
          },
        },
      ]
    : [],
);

const edge = size - 8;
const layers = Array.from(
  Map.groupBy(
    all.filter((cell) => !cell.flash),
    (cell) => (Math.round(cell.base * 50) / 50).toFixed(2),
  ),
  ([opacity, group]) => ({
    opacity,
    d: group.map(({ x, y }) => `M${x + 4} ${y}h${edge}a4 4 0 0 1 4 4v${edge}a4 4 0 0 1-4 4h-${edge}a4 4 0 0 1-4-4v-${edge}a4 4 0 0 1 4-4z`).join(""),
  }),
);

const css = `
.cal-tw { animation: cal-tw 5s cubic-bezier(.65,0,.35,1) infinite both; }
@keyframes cal-tw { 0%, 62%, 100% { opacity: 0.25; } 74% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .cal-tw { animation: none; } }
`;

export function CalendarGrid({ className }: { className: string }) {
  const [ref, near] = useNear<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {near && (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          className="absolute top-1/2 left-1/2 max-w-none -translate-1/2"
        >
          <style>{css}</style>
          {layers.map((layer) => (
            <path key={layer.opacity} d={layer.d} fill="#ffffff" fillOpacity={layer.opacity} />
          ))}
          {cells.map((cell, i) => (
            <rect
              key={i}
              className="cal-tw"
              style={cell.style}
              x={cell.x}
              y={cell.y}
              width={size}
              height={size}
              rx={4}
              fill="#ffffff"
              fillOpacity={cell.opacity}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
