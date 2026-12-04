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

const cells = Array.from({ length: cols * rows }, (_, i) => {
  const c = Math.floor(i / rows);
  const v = noise(i + 1);
  const lit = windows.some(([a, b]) => c >= a && c <= b);
  return {
    x: c * step,
    y: (i % rows) * step,
    opacity: Number(cellOpacity(lit, v).toFixed(2)),
    pulse: lit && v > 0.9,
  };
});

const css = `
.cal-pulse { animation: cal-pulse 4.8s cubic-bezier(.65,0,.35,1) infinite both; }
@keyframes cal-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
@media (prefers-reduced-motion: reduce) { .cal-pulse { animation: none; } }
`;

export function CalendarGrid({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        className="absolute top-1/2 left-1/2 max-w-none -translate-1/2"
      >
        <style>{css}</style>
        {cells.map((cell, i) => (
          <rect
            key={i}
            className={cell.pulse ? "cal-pulse" : undefined}
            style={
              cell.pulse
                ? { animationDelay: `${-noise(i + 7) * 4.8}s` }
                : undefined
            }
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
    </div>
  );
}
