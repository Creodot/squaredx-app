import { Card, Glow, Label, Pill, Scene, Text, font, ink, io, out, products } from "../Glass";

const T = 11.2;
const story = ["deck", "veil", "under", "top", "pill", "knob", "fill", "lit", "last", "readout", "rset", "rlast", "rsmall", "rwide", "cursor", "arrow", "press", "bar", "eq"];
const ambient = ["breathe", "ring", "float", "drift", "bob", "flow"];
const pose = (x: number, y: number, r: number, s: number) => `transform: translate(${x}px, ${y}px) rotate(${r}deg) scale(${s});`;
const front = pose(0, 0, 0, 1);
const back = pose(0, -12, 0, 0.95);
const ease = `animation-timing-function: ${out};`;
const swipe = "animation-timing-function: cubic-bezier(.5,0,.9,.4);";

const pc = (s: number) => `${+((s / T) * 100).toFixed(3)}%`;
const kf = (name: string, steps: [number[], string][]) =>
  `@keyframes il-depth-${name} {\n${steps.map(([ts, body]) => `  ${ts.map(pc).join(", ")} { ${body} }`).join("\n")}\n}`;
const delay = (cls: string, s: number) => `${story.map((n) => `.${cls} .il-depth-${n}`).join(", ")} { animation-delay: -${s}s; }`;

const css = `
${story.map((s) => `.il-depth-${s}`).join(", ")} {
  animation: ${T}s ${io} infinite both;
}
${story.map((s) => `.il-depth-${s} { animation-name: il-depth-${s}; }`).join("\n")}
.il-depth-deck { transform-box: view-box; transform-origin: 200px 149px; }
.il-depth-rest { ${back} }
.il-depth-press, .il-depth-breathe, .il-depth-ring, .il-depth-float, .il-depth-drift { transform-box: fill-box; transform-origin: center; }
.il-depth-arrow { transform-box: fill-box; transform-origin: 0 0; }
.il-depth-bar { transform-box: fill-box; transform-origin: 50% 100%; }
.il-depth-breathe { animation: il-depth-breathe 2.8s ${io} infinite; }
.il-depth-ring { animation: il-depth-ring 11.2s linear infinite; }
.il-depth-float { animation: il-depth-float 5.6s ${io} infinite; }
.il-depth-drift { animation: il-depth-drift 11.2s ${io} infinite; }
.il-depth-bob { animation: il-depth-bob 2.8s ${io} infinite; }
.il-depth-flow { animation: il-depth-flow 2.8s linear infinite; }
@keyframes il-depth-breathe {
  0%, 100% { opacity: 0; transform: scale(0.8); }
  50% { opacity: 0.8; transform: scale(1.15); }
}
@keyframes il-depth-ring { to { transform: rotate(360deg); } }
@keyframes il-depth-flow { to { stroke-dashoffset: -10; } }
@keyframes il-depth-float {
  0%, 50%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-2px) rotate(0.6deg); }
  75% { transform: translateY(1.5px) rotate(-0.6deg); }
}
@keyframes il-depth-drift {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-2.5px) rotate(-0.8deg); }
}
@keyframes il-depth-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-1.5px); }
}
${kf("deck", [
  [[0, 4.6], `opacity: 1; ${front} ${swipe}`],
  [[5.2], `opacity: 1; ${pose(360, 12, 6, 1)}`],
  [[5.22], `opacity: 0; ${pose(360, 12, 6, 1)}`],
  [[5.7], `opacity: 0; ${pose(18, -12, 0, 0.95)} ${ease}`],
  [[6.4, T - 0.6], `opacity: 1; ${back}`],
  [[T], `opacity: 1; ${front}`],
])}
${kf("veil", [[[0, 5.22], "opacity: 0;"], [[5.25, T - 0.6], "opacity: 0.55;"], [[T], "opacity: 0;"]])}
${kf("under", [[[0, 5.24], "opacity: 0;"], [[5.26, T - 0.02], "opacity: 1;"], [[T], "opacity: 0;"]])}
${kf("top", [[[0, 5.24], "opacity: 1;"], [[5.26, T - 0.02], "opacity: 0;"], [[T], "opacity: 1;"]])}
${kf("pill", [
  [[0, 3.5], `opacity: 0; transform: translateY(6px); ${ease}`],
  [[4.1, 5.22], "opacity: 1; transform: translateY(0);"],
  [[5.3, T], "opacity: 0; transform: translateY(6px);"],
])}
${kf("knob", [[[0, 1], "transform: translateX(0);"], [[2.2, 2.6], `transform: translateX(54px); ${ease}`], [[3.4, T], "transform: translateX(0);"]])}
${kf("fill", [[[0, 1], "stroke-dashoffset: 54;"], [[2.2, 2.6], `stroke-dashoffset: 0; ${ease}`], [[3.4, T], "stroke-dashoffset: 54;"]])}
${kf("bar", [[[0, 1], "transform: scaleY(0);"], [[2.2, 5.22], "transform: scaleY(1);"], [[5.3, T], "transform: scaleY(0);"]])}
${kf("eq", [[[0, 2], "opacity: 0;"], [[2.3, 5.22], "opacity: 1;"], [[5.3, T], "opacity: 0;"]])}
${kf("lit", [[[0, 1], "opacity: 1;"], [[1.3, 2.8], "opacity: 0;"], [[3.2, T], "opacity: 1;"]])}
${kf("last", [[[0, 1.9], "opacity: 0;"], [[2.2, 2.6], "opacity: 1;"], [[2.9, T], "opacity: 0;"]])}
${kf("readout", [
  [[0, 0.9], `opacity: 0; transform: translateY(4px); ${ease}`],
  [[1.2, 5.22], "opacity: 1; transform: translateY(0);"],
  [[5.3, T], "opacity: 0; transform: translateY(4px);"],
])}
${kf("rset", [[[0, 1.4], "opacity: 1;"], [[1.6, T], "opacity: 0;"]])}
${kf("rlast", [[[0, 1.4], "opacity: 0;"], [[1.6, 3.4], "opacity: 1;"], [[3.6, T], "opacity: 0;"]])}
${kf("rsmall", [[[0, 3.4], "opacity: 1;"], [[3.6, T], "opacity: 0;"]])}
${kf("rwide", [[[0, 3.4], "opacity: 0;"], [[3.6, T], "opacity: 1;"]])}
${kf("cursor", [
  [[0, 0.35], `opacity: 0; transform: translate(60px, 56px); ${ease}`],
  [[0.9, 1], "opacity: 1; transform: translate(0, 0);"],
  [[2.2, 2.6], `opacity: 1; transform: translate(54px, 0); ${ease}`],
  [[3.4], "opacity: 0; transform: translate(80px, 44px);"],
  [[T], "opacity: 0; transform: translate(60px, 56px);"],
])}
${kf("arrow", [[[0, 0.9], "transform: scale(1);"], [[1, 2.5], "transform: scale(0.86);"], [[2.65, T], "transform: scale(1);"]])}
${kf("press", [
  [[0, 0.9], "opacity: 0; transform: scale(0.5);"],
  [[0.92], `opacity: 0.6; transform: scale(0.6); ${ease}`],
  [[1.4], "opacity: 0; transform: scale(1.7);"],
  [[2.5], "opacity: 0; transform: scale(0.5);"],
  [[2.52], `opacity: 0.6; transform: scale(0.6); ${ease}`],
  [[3, T], "opacity: 0; transform: scale(1.7);"],
])}
${delay("il-depth-a", 4.3)}
${delay("il-depth-b", 9.9)}
@media (prefers-reduced-motion: reduce) {
  ${[...story, ...ambient].map((s) => `.il-depth-${s}`).join(", ")} { animation: none; }
}
`;

const id = "il-depth";
const ticks = ["10%", "20%", "30%", "40%", "50%"];
const x0 = 92, x1 = 308, at = (i: number) => x0 + ((x1 - x0) * i) / 4;
const arrow = "M0 0V16.4L4.3 12.4L7.2 18.6L10 17.3L7.2 11.2H13Z";
const mono = (x: number, y: number, text: string, color: string = ink.faint, anchor: "start" | "middle" | "end" = "middle") => (
  <Text x={x} y={y} size={9} color={color} family={font.mono} anchor={anchor}>{text}</Text>
);

function Slide({ product, settle, behind = false, float }: { product: string; settle: number; behind?: boolean; float: string }) {
  const k = at(settle), last = at(settle + 1);
  const bars = [{ x: 262, cls: "", fill: ink.fg, label: ticks[settle] }, { x: 300, cls: "il-depth-bar", fill: ink.muted, label: ticks[settle + 1] }];
  const chip = (c: string, w: number, shown: boolean) => (
    <rect className={c} x={k - w / 2} y={124} width={w} height={16} rx={8} fill="#1a1a1d" stroke={ink.edge} opacity={shown ? 1 : 0} />
  );
  const value = (c: string, text: string, shown: boolean) => (
    <g className={c} opacity={shown ? 1 : 0}>{mono(k, 135, text, ink.fg)}</g>
  );
  return (
    <g className={behind ? "il-depth-deck il-depth-rest" : "il-depth-deck"}>
      <g className={float}>
        <Card id={id} x={60} y={64} w={280} h={170}>
          <g>
            <Text x={82} y={94} size={13}>{product}</Text>
            <Label x={82} y={110}>PROMOTION DEPTH</Label>
            {mono(252, 110, "SALES", ink.faint, "end")}
            {bars.map((b) => (
              <g key={b.label}>
                <rect className={b.cls} x={b.x} y={76} width={22} height={34} rx={3} fill={b.fill} />
                {mono(b.x + 11, 120, b.label)}
              </g>
            ))}
            <path className="il-depth-flow" d="M258 76H326" stroke={ink.faint} strokeDasharray="3 2" />
            <g className="il-depth-eq">
              <path d="M292 72V80" stroke={ink.soft} strokeLinecap="round" />
              <Text x={292} y={97} size={11} color={ink.fg} family={font.mono} anchor="middle">=</Text>
            </g>
            <path d={`M${x0} 168H${x1}`} stroke={ink.edge} strokeWidth={3} strokeLinecap="round" />
            <path
              className="il-depth-fill"
              d={`M${x0} 168H${last}`}
              stroke={ink.soft}
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={`${last - x0} ${last - x0}`}
              strokeDashoffset={last - k}
            />
            {ticks.map((t, i) => <g key={t}>{mono(at(i), 194, t)}</g>)}
            <g className="il-depth-lit">{mono(k, 194, ticks[settle], ink.fg)}</g>
            <g className="il-depth-last" opacity={0}>{mono(last, 194, ticks[settle + 1], ink.fg)}</g>
            <circle className="il-depth-ring" cx={last} cy={168} r={7} fill="none" stroke={ink.faint} strokeDasharray="2 2" pathLength={48} />
            {mono(last, 152, "LAST SPRING")}
            <g className="il-depth-knob">
              <circle className="il-depth-breathe" cx={k} cy={168} r={16} fill={`url(#${id}-spot)`} opacity={0} />
              <Glow id={id} cx={k} cy={168} r={6} />
              <g className="il-depth-readout">
                {chip("il-depth-rsmall", 34, false)}
                {chip("il-depth-rwide", 70, true)}
                {value("il-depth-rset", ticks[settle], false)}
                {value("il-depth-rlast", ticks[settle + 1], false)}
                {value("il-depth-rwide", "Same sales", true)}
              </g>
            </g>
          </g>
        </Card>
        <rect className="il-depth-veil" x={60} y={64} width={280} height={170} rx={14} fill="#0b0b0c" opacity={behind ? 0.55 : 0} />
        <g className="il-depth-cursor" opacity={0}>
          <g transform={`translate(${k + 2} 171)`}>
            <circle className="il-depth-press" cx={-2} cy={-3} r={11} fill="none" stroke={ink.fg} strokeWidth={1.2} opacity={0} />
            <g className="il-depth-arrow">
              <path d={arrow} fill="#ffffff" stroke="#0e0e10" strokeOpacity={0.5} strokeWidth={0.8} strokeLinejoin="round" filter={`url(#${id}-cursor)`} />
            </g>
          </g>
        </g>
      </g>
      <g className="il-depth-bob">
        <g className="il-depth-pill" opacity={behind ? 0 : 1}>
          <Pill x={196} y={240} text={`Same sales at ${ticks[settle]}`} icon="check" />
        </g>
      </g>
    </g>
  );
}

export function Depth() {
  const serum = { product: products[0], settle: 3, float: "il-depth-float" };
  const lipstick = { product: products[1], settle: 2, float: "il-depth-drift" };
  return (
    <Scene id={id} label="Discount depth sliders showing shallower discounts sell the same as last spring">
      <style>{css}</style>
      <defs>
        <filter id={`${id}-cursor`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>
      <g className="il-depth-b">
        <g className="il-depth-under">
          <Slide {...lipstick} behind />
        </g>
      </g>
      <g className="il-depth-a">
        <Slide {...serum} />
      </g>
      <g className="il-depth-b">
        <g className="il-depth-top" opacity={0}>
          <Slide {...lipstick} />
        </g>
      </g>
    </Scene>
  );
}
