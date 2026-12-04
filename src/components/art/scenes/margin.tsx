import { Bubble, Card, font, Glow, ink, Node, Pill, Scene, Text } from "../Glass";

const front = "translate(0, 0) rotate(0deg) scale(1)";
const back = "translate(0, -12px) rotate(0deg) scale(0.96)";
const tucked = "translate(0, 0) rotate(0deg) scale(0.96)";
const gone = "translate(380px, 14px) rotate(6deg) scale(1)";

const css = `
[class*="il-margin-"] {
  animation-duration: 12s;
  animation-iteration-count: infinite;
  animation-fill-mode: both;
  animation-timing-function: cubic-bezier(.65,0,.35,1);
}
.il-margin-q1 [class*="il-margin-"] { animation-delay: 0.96s; }
.il-margin-p2 [class*="il-margin-"] { animation-delay: -5.04s; }
.il-margin-p1, .il-margin-q1, .il-margin-p2, .il-margin-q2 { transform-box: view-box; transform-origin: 200px 115px; }
.il-margin-p1 { animation-name: il-margin-p1; }
.il-margin-q1 { animation-name: il-margin-q1; transform: ${back}; }
.il-margin-p2 { animation-name: il-margin-p2; opacity: 0; }
.il-margin-q2 { animation-name: il-margin-q2; opacity: 0; transform: ${back}; }
.il-margin-veil { animation-name: il-margin-veil; }
.il-margin-grow { animation-name: il-margin-grow; animation-timing-function: cubic-bezier(.16,1,.3,1); transform-box: fill-box; transform-origin: 50% 100%; }
.il-margin-outline { animation-name: il-margin-outline; }
.il-margin-base { animation-name: il-margin-base; }
.il-margin-borrowed { animation-name: il-margin-borrowed; }
.il-margin-real { animation-name: il-margin-real; }
.il-margin-step1 { animation-name: il-margin-step1; }
.il-margin-step2 { animation-name: il-margin-step2; }
.il-margin-step3 { animation-name: il-margin-step3; }
.il-margin-result { animation-name: il-margin-result; animation-timing-function: cubic-bezier(.16,1,.3,1); }
.il-margin-pill { animation-name: il-margin-pill; animation-timing-function: cubic-bezier(.16,1,.3,1); }
.il-margin-float { animation-name: il-margin-float; animation-duration: 6s; }
.il-margin-bob { animation-name: il-margin-bob; animation-duration: 6s; }
.il-margin-flow { animation-name: il-margin-flow; animation-duration: 1.5s; animation-timing-function: linear; }
.il-margin-halo, .il-margin-ping { transform-box: fill-box; transform-origin: center; opacity: 0; }
.il-margin-halo { animation-name: il-margin-halo; animation-duration: 4s; }
.il-margin-ping { animation-name: il-margin-ping; animation-duration: 6s; animation-delay: -0.8s; animation-timing-function: cubic-bezier(.16,1,.3,1); }
.il-margin-feed { animation-name: il-margin-feed; animation-duration: 6s; }
.il-margin-lit { animation-name: il-margin-lit; animation-duration: 6s; opacity: 0; }
@keyframes il-margin-p1 { 0%, 3% { opacity: 1; transform: ${front}; } 8% { opacity: 1; transform: ${gone}; } 8.01%, 100% { opacity: 0; transform: ${gone}; } }
@keyframes il-margin-q1 {
  0%, 3% { opacity: 1; transform: ${back}; }
  8%, 53% { opacity: 1; transform: ${front}; }
  58% { opacity: 1; transform: ${gone}; }
  58.01%, 100% { opacity: 0; transform: ${gone}; }
}
@keyframes il-margin-p2 {
  0%, 8.5% { opacity: 0; transform: ${tucked}; }
  9% { opacity: 1; transform: ${tucked}; }
  13%, 53% { opacity: 1; transform: ${back}; }
  58%, 100% { opacity: 1; transform: ${front}; }
}
@keyframes il-margin-q2 {
  0%, 58.5% { opacity: 0; transform: ${tucked}; }
  59% { opacity: 1; transform: ${tucked}; }
  63%, 100% { opacity: 1; transform: ${back}; }
}
@keyframes il-margin-veil { 0%, 50.5% { opacity: 0; } 50.6%, 95% { opacity: 1; } 100% { opacity: 0; } }
@keyframes il-margin-grow { 0%, 1% { transform: scaleY(0); } 7%, 50.5% { transform: scaleY(1); } 50.6%, 100% { transform: scaleY(0); } }
@keyframes il-margin-outline { 0%, 7% { opacity: 0; } 7.1%, 50.5% { opacity: 1; } 50.6%, 100% { opacity: 0; } }
@keyframes il-margin-base { 0%, 10% { transform: translateX(-72px); } 16%, 50.5% { transform: translateX(0); } 50.6%, 100% { transform: translateX(-72px); } }
@keyframes il-margin-borrowed { 0%, 20% { transform: translateX(-144px); } 26%, 50.5% { transform: translateX(0); } 50.6%, 100% { transform: translateX(-144px); } }
@keyframes il-margin-real { 0%, 30% { transform: translateX(-216px); } 36%, 50.5% { transform: translateX(0); } 50.6%, 100% { transform: translateX(-216px); } }
@keyframes il-margin-step1 { 0%, 15% { opacity: 0; } 17%, 50.5% { opacity: 1; } 50.6%, 100% { opacity: 0; } }
@keyframes il-margin-step2 { 0%, 25% { opacity: 0; } 27%, 50.5% { opacity: 1; } 50.6%, 100% { opacity: 0; } }
@keyframes il-margin-step3 { 0%, 35% { opacity: 0; } 37%, 50.5% { opacity: 1; } 50.6%, 100% { opacity: 0; } }
@keyframes il-margin-result { 0%, 36% { opacity: 0; } 40%, 50.5% { opacity: 1; } 50.6%, 100% { opacity: 0; } }
@keyframes il-margin-pill { 0%, 39% { opacity: 0; transform: translateY(6px); } 43%, 50.5% { opacity: 1; transform: translateY(0); } 50.6%, 100% { opacity: 0; transform: translateY(6px); } }
@keyframes il-margin-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
@keyframes il-margin-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.5px); } }
@keyframes il-margin-flow { to { stroke-dashoffset: -7; } }
@keyframes il-margin-halo { 0%, 100% { opacity: 0; transform: scale(0.94); } 50% { opacity: 1; transform: scale(1.08); } }
@keyframes il-margin-ping { 0% { opacity: 0; transform: scale(1); } 3% { opacity: 0.8; } 12%, 100% { opacity: 0; transform: scale(1.45); } }
@keyframes il-margin-feed { 0%, 22%, 100% { transform: translateY(0); } 4%, 16% { transform: translateY(-3px); } }
@keyframes il-margin-lit { 0%, 22%, 100% { opacity: 0; } 4%, 16% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  [class*="il-margin-"] { animation: none; }
}
`;

const chart = { floor: 146, top: 80, w: 40, columns: [92, 164, 236, 308] } as const;
const span = chart.floor - chart.top;
const columns = ["UPLIFT", "BASELINE", "BORROWED", "REAL EFFECT"] as const;

type Product = { name: string; baseline: number; borrowed: number };
type Mode = "done" | "live" | "start";

const serum = { name: "Hydrating serum 30ml", baseline: 0.35, borrowed: 0.2 } as const;
const lipstick = { name: "Matte lipstick range", baseline: 0.15, borrowed: 0.6 } as const;

function Band({ x, y, h, fill, className }: { x: number; y: number; h: number; fill: string; className?: string }) {
  return (
    <g className={className}>
      <rect x={x} y={y + 1} width={chart.w} height={h - 2} rx={2} fill={fill} />
      <path d={`M${x + 2} ${y + 1.5}H${x + chart.w - 2}`} stroke="#ffffff" strokeOpacity={0.45} />
    </g>
  );
}

function Panel({ id, product, mode }: { id: string; product: Product; mode: Mode }) {
  const cls = (name: string) => (mode === "live" ? `il-margin-${name}` : undefined);
  const b = product.baseline * span;
  const r = product.borrowed * span;
  const e = span - b - r;
  const left = chart.columns.map((c) => c - chart.w / 2);
  const glass = `url(#${id}-glass)`;
  const steps = [chart.top, chart.top + b, chart.top + b + r];
  return (
    <Card id={id} x={40} y={34} w={320} h={162} hi>
      <Text x={56} y={52} size={9} color={ink.muted} family={font.mono}>
        WHAT THE PROMOTION REALLY MADE
      </Text>
      <Text x={56} y={69} size={13}>
        {product.name}
      </Text>
      <path d={`M56 ${chart.floor}H344`} stroke={ink.edge} />
      {columns.map((label, i) => (
        <Text key={label} x={chart.columns[i]} y={160} size={9} color={ink.muted} family={font.mono} anchor="middle">
          {label}
        </Text>
      ))}
      {mode !== "start" && (
        <g>
          <g className={cls("outline")} fill="none" stroke="#ffffff" strokeOpacity={0.3} strokeDasharray="3 3">
            <rect x={left[0] + 1} y={chart.top + 1} width={chart.w - 2} height={span - 1} rx={2} />
            <path d={`M${left[0] + 1} ${steps[1]}H${left[0] + chart.w - 1}M${left[0] + 1} ${steps[2]}H${left[0] + chart.w - 1}`} />
          </g>
          {steps.map((y, i) => (
            <path
              key={y}
              className={cls(`step${i + 1}`)}
              d={`M${left[i] + chart.w + 2} ${y + 1}H${left[i + 1] - 2}`}
              stroke="#ffffff"
              strokeOpacity={0.35}
              strokeDasharray="2 3"
            />
          ))}
          <g className={cls("grow")}>
            <Band className={cls("base")} x={left[1]} y={steps[0]} h={b} fill={glass} />
            <Band className={cls("borrowed")} x={left[2]} y={steps[1]} h={r} fill={glass} />
            <Band className={cls("real")} x={left[3]} y={steps[2]} h={e} fill={glass} />
          </g>
          <g className={cls("result")}>
            <Band x={left[3]} y={steps[2]} h={e} fill={`url(#${id}-bright)`} />
            <Glow id={id} cx={chart.columns[3]} cy={steps[2] + 2} r={3} />
          </g>
          <g className={cls("pill")}>
            <Pill x={199} y={168} text="Real effect, not uplift" dot={ink.fg} />
          </g>
        </g>
      )}
      {mode !== "done" && <rect className={cls("veil")} x={40} y={34} width={320} height={162} rx={14} fill="#0b0b0c" fillOpacity={0.55} />}
    </Card>
  );
}

export function MarginTrio() {
  const id = "il-margin";
  const links = ["M64 230 C70 208 160 206 186 234", "M150 248H180", "M250 248H220", "M336 230 C330 208 240 206 214 234"];
  const bubbles = [
    { x: 64, icon: "bars", label: "Sales", delay: "-5.04s" },
    { x: 132, icon: "wave", label: "Baseline", delay: "-3.96s" },
    { x: 268, icon: "layers", label: "Borrowed", delay: "-2.76s" },
    { x: 336, icon: "target", label: "Margin", delay: "-1.44s" },
  ] as const;
  const deck = [
    { cls: "il-margin-q2", product: lipstick, mode: "start" },
    { cls: "il-margin-p2", product: serum, mode: "live" },
    { cls: "il-margin-q1", product: lipstick, mode: "live" },
    { cls: "il-margin-p1", product: serum, mode: "done" },
  ] as const;
  return (
    <Scene id={id} label="A waterfall from promotion uplift to its real effect, cycling through two products">
      <style>{css}</style>
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a7a84" />
          <stop offset="1" stopColor="#3c3c43" />
        </linearGradient>
        <linearGradient id={`${id}-bright`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d4d4d8" />
        </linearGradient>
        <clipPath id={`${id}-view`}>
          <rect width={400} height={300} />
        </clipPath>
      </defs>
      <path d="M200 196V228" stroke="#ffffff" strokeOpacity={0.3} />
      {links.map((d) => (
        <path key={d} className="il-margin-flow" d={d} fill="none" stroke="#ffffff" strokeOpacity={0.22} strokeDasharray="3 4" />
      ))}
      <g clipPath={`url(#${id}-view)`}>
        <g className="il-margin-float">
          {deck.map((c) => (
            <g key={c.cls} className={c.cls}>
              <Panel id={id} product={c.product} mode={c.mode} />
            </g>
          ))}
        </g>
      </g>
      <g className="il-margin-bob">
        <circle className="il-margin-halo" cx={200} cy={248} r={28} fill="none" stroke="#ffffff" strokeOpacity={0.16} />
        <circle className="il-margin-ping" cx={200} cy={248} r={22} fill="none" stroke="#ffffff" strokeOpacity={0.5} />
        <Node id={id} cx={200} cy={248} r={20} />
      </g>
      {bubbles.map((b) => (
        <g key={b.label}>
          <g className="il-margin-feed" style={{ animationDelay: b.delay }}>
            <Bubble id={id} cx={b.x} cy={248} icon={b.icon} />
            <circle
              className="il-margin-lit"
              style={{ animationDelay: b.delay }}
              cx={b.x}
              cy={248}
              r={18}
              fill="#ffffff"
              fillOpacity={0.06}
              stroke="#ffffff"
              strokeOpacity={0.4}
            />
          </g>
          <Text x={b.x} y={282} size={9} color={ink.muted} anchor="middle">
            {b.label}
          </Text>
        </g>
      ))}
    </Scene>
  );
}
