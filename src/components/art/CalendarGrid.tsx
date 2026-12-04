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

const cells = Array.from({ length: cols * rows }, (_, i) => {
  const c = Math.floor(i / rows);
  const v = noise(i + 1);
  const lit = windows.some(([a, b]) => c >= a && c <= b);
  const base = cellOpacity(lit, v);
  const flash = twinkle(lit, noise(i + 101));
  return {
    x: c * step,
    y: (i % rows) * step,
    opacity: Number((flash ? flash.peak : base).toFixed(2)),
    style: flash
      ? {
          opacity: base / flash.peak,
          animationDuration: `${flash.duration.toFixed(2)}s`,
          animationDelay: `${(-noise(i + 7) * flash.duration).toFixed(2)}s`,
        }
      : undefined,
  };
});

const css = `
.cal-tw { animation: cal-tw 5s cubic-bezier(.65,0,.35,1) infinite both; }
@keyframes cal-tw { 0%, 62%, 100% { opacity: 0.25; } 74% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .cal-tw { animation: none; } }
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
            className={cell.style ? "cal-tw" : undefined}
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
    </div>
  );
}
