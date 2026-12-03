// Illustrative depth curve: volume response against discount depth.
// Shape only. Not fitted to any client's data.

const W = 640;
const H = 340;
const L = 64;
const R = 612;
const T = 28;
const B = 284;
const MAX_D = 60;

const x = (d: number) => L + (d / MAX_D) * (R - L);
const y = (v: number) => B - (v / 100) * (B - T);
const response = (d: number) => 100 * (1 - Math.exp(-d / 12.5));

const path = Array.from({ length: 61 }, (_, d) => `${d === 0 ? "M" : "L"}${x(d).toFixed(1)},${y(response(d)).toFixed(1)}`).join(" ");
const ran = [10, 20, 40, 50];
const knee = 40;

export function DepthCurve() {
  return (
    <figure className="rounded-xl border border-white/10 bg-[#0e0e10]/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs">
        <span className="text-muted">Volume response by discount depth · one product, one market</span>
        <span className="rounded-full border border-warn/40 px-2.5 py-0.5 tracking-wide text-warn uppercase">
          Illustrative
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-labelledby="depth-title depth-desc"
      >
        <title id="depth-title">Depth curve</title>
        <desc id="depth-desc">
          Extra volume rises quickly from 10% to 30% off, then flattens. Past about 40% off, more
          depth buys almost no extra volume.
        </desc>

        {/* wasted depth band */}
        <rect x={x(knee)} y={T} width={x(MAX_D) - x(knee)} height={B - T} fill="#f0c27a" opacity="0.07" />

        {[0, 25, 50, 75, 100].map((v) => (
          <line key={v} x1={L} x2={R} y1={y(v)} y2={y(v)} stroke="#232327" />
        ))}
        {[0, 10, 20, 30, 40, 50, 60].map((d) => (
          <text key={d} x={x(d)} y={B + 24} textAnchor="middle" fontSize="12" fill="#6b6b73" className="num">
            {d}%
          </text>
        ))}
        <text x={L - 14} y={y(100) + 4} textAnchor="end" fontSize="12" fill="#6b6b73">High</text>
        <text x={L - 14} y={y(0) + 4} textAnchor="end" fontSize="12" fill="#6b6b73">None</text>
        <text x={(L + R) / 2} y={H - 2} textAnchor="middle" fontSize="12" fill="#9a9aa2">
          Discount depth
        </text>

        <path d={path} fill="none" stroke="#f4f4f5" strokeWidth="2" />

        {/* depths actually run */}
        {ran.map((d) => (
          <circle key={d} cx={x(d)} cy={y(response(d))} r="5" fill="#0b0b0c" stroke="#f4f4f5" strokeWidth="1.6" />
        ))}

        {/* knee marker */}
        <line x1={x(knee)} x2={x(knee)} y1={T} y2={B} stroke="#8be4b4" strokeDasharray="3 4" />
        <circle cx={x(knee)} cy={y(response(knee))} r="6" fill="#8be4b4" />
        <text x={x(knee) - 12} y={y(response(knee)) + 62} textAnchor="end" fontSize="13" fill="#8be4b4">
          Extra depth stops paying
        </text>
        <text x={R - 6} y={y(response(50)) + 34} textAnchor="end" fontSize="12" fill="#f0c27a">
          50% sold about the same
        </text>
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted">
        Each dot is a depth you actually ran. Past the marked point, the extra ten points of discount
        bought almost no extra volume.
      </figcaption>
    </figure>
  );
}
