import type { ReactNode } from "react";
import { Card, Glow, Pill, Scene, Text, font, ink, io, out, products } from "../Glass";

const story = `11s ${io} infinite var(--il-volume-delay)`;
const back = "translate(0, 15px) scale(0.95)";
const gone = "translateX(380px) rotate(6deg)";

const css = `
.il-volume-a { --il-volume-delay: -4.18s; }
.il-volume-b { --il-volume-delay: -9.68s; }
.il-volume-front.il-volume-b, .il-volume-back.il-volume-a, .il-volume-dim, .il-volume-before, .il-volume-cursor, .il-volume-pulse, .il-volume-press { opacity: 0; }
.il-volume-b .il-volume-dim { opacity: 0.55; }
.il-volume-front { animation: il-volume-front ${story}; }
.il-volume-back { animation: il-volume-back ${story}; }
.il-volume-deck, .il-volume-lift, .il-volume-float { transform-box: view-box; transform-origin: 200px 141px; }
.il-volume-deck { animation: il-volume-deck ${story}; }
.il-volume-b .il-volume-deck { transform: ${back}; }
.il-volume-dim { animation: il-volume-dim ${story}; }
.il-volume-lift { animation: il-volume-lift ${story}; }
.il-volume-float { animation: il-volume-float 11s ease-in-out infinite; }
.il-volume-bob { transform-box: fill-box; transform-origin: center; animation: il-volume-float 5.5s ease-in-out infinite; }
.il-volume-flow { stroke-dasharray: 3 4; animation: il-volume-flow 1.4s linear infinite; }
.il-volume-pulse, .il-volume-press { transform-box: fill-box; transform-origin: center; }
.il-volume-pulse { animation: il-volume-pulse 2.75s ${out} infinite; }
.il-volume-press { animation: il-volume-press ${story}; }
.il-volume-ride { offset-distance: 100%; offset-rotate: 0deg; animation: il-volume-drag ${story}; }
.il-volume-glow { animation: il-volume-drag ${story}, il-volume-glow ${story}; }
.il-volume-fill { animation: il-volume-drag ${story}, il-volume-fill ${story}; }
.il-volume-breathe { transform-box: fill-box; transform-origin: center; animation: il-volume-breathe 2.2s ease-in-out infinite alternate; }
.il-volume-cursor { animation: il-volume-cursor ${story}; }
.il-volume-tap { transform-box: fill-box; transform-origin: 0 0; animation: il-volume-tap ${story}; }
.il-volume-cross { animation: il-volume-cross ${story}; }
.il-volume-tip { animation: il-volume-tip ${story}; }
.il-volume-before { animation: il-volume-before ${story}; }
.il-volume-after { animation: il-volume-after ${story}; }
.il-volume-pill { animation: il-volume-pill 5.5s ${io} infinite -4.18s; }
@keyframes il-volume-front { 0% { opacity: 0; animation-timing-function: step-end; } 2.5% { opacity: 1; animation-timing-function: step-end; } 52.2%, 100% { opacity: 0; } }
@keyframes il-volume-back { 0% { opacity: 1; animation-timing-function: step-end; } 2.5%, 54% { opacity: 0; } 58%, 100% { opacity: 1; } }
@keyframes il-volume-deck { 0% { transform: ${back}; } 5.45% { transform: none; } 46.4% { transform: none; animation-timing-function: cubic-bezier(.5,0,.75,0); } 51.85%, 52.2% { transform: ${gone}; } 52.3%, 100% { transform: ${back}; } }
@keyframes il-volume-dim { 0% { opacity: 0.55; } 5.45%, 52.2% { opacity: 0; } 52.3%, 100% { opacity: 0.55; } }
@keyframes il-volume-lift { 0%, 30% { transform: scale(1); } 33% { transform: scale(1.02); } 37%, 100% { transform: scale(1); } }
@keyframes il-volume-float { 0%, 50%, 100% { transform: translateY(0) rotate(0deg); } 25% { transform: translateY(-2px) rotate(-0.6deg); } 75% { transform: translateY(2px) rotate(0.6deg); } }
@keyframes il-volume-flow { to { stroke-dashoffset: -14; } }
@keyframes il-volume-pulse { 0% { opacity: 0.55; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(2.6); } }
@keyframes il-volume-press { 0%, 9.5% { opacity: 0; transform: scale(1); animation-timing-function: ${out}; } 10% { opacity: 0.6; transform: scale(1); animation-timing-function: ${out}; } 14%, 100% { opacity: 0; transform: scale(2.8); } }
@keyframes il-volume-drag { 0%, 15% { offset-distance: 0%; } 29%, 60% { offset-distance: 100%; } 60.01%, 100% { offset-distance: 0%; } }
@keyframes il-volume-glow { 0%, 12% { opacity: 0; } 14%, 60% { opacity: 1; } 60.01%, 100% { opacity: 0; } }
@keyframes il-volume-fill { 0%, 29% { opacity: 0.7; } 33%, 100% { opacity: 1; } }
@keyframes il-volume-breathe { from { transform: scale(0.92); } to { transform: scale(1.12); } }
@keyframes il-volume-cursor { 0%, 4% { opacity: 0; transform: translate(40px, 48px); animation-timing-function: ${out}; } 9%, 33% { opacity: 1; transform: translate(0, 0); } 37%, 100% { opacity: 0; transform: translate(30px, 44px); } }
@keyframes il-volume-tap { 0%, 9% { transform: scale(1); } 10% { transform: scale(0.84); } 12%, 100% { transform: scale(1); } }
@keyframes il-volume-cross { 0%, 12% { opacity: 0; animation-timing-function: ${out}; } 14%, 60% { opacity: 1; } 60.01%, 100% { opacity: 0; } }
@keyframes il-volume-tip { 0%, 10% { opacity: 0; transform: translateY(5px); animation-timing-function: ${out}; } 13%, 60% { opacity: 1; transform: translateY(0); } 60.01%, 100% { opacity: 0; transform: translateY(5px); } }
@keyframes il-volume-before { 0%, 28% { opacity: 1; transform: translateY(0); } 31%, 60% { opacity: 0; transform: translateY(-4px); } 60.01%, 100% { opacity: 1; transform: translateY(0); } }
@keyframes il-volume-after { 0%, 29% { opacity: 0; transform: translateY(4px); animation-timing-function: ${out}; } 32%, 60% { opacity: 1; transform: translateY(0); } 60.01%, 100% { opacity: 0; transform: translateY(4px); } }
@keyframes il-volume-pill { 0%, 62% { opacity: 0; transform: translateY(6px); animation-timing-function: ${out}; } 72%, 82% { opacity: 1; transform: translateY(0); } 90%, 100% { opacity: 0; transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) {
  .il-volume-front, .il-volume-back, .il-volume-deck, .il-volume-dim, .il-volume-lift, .il-volume-float, .il-volume-bob, .il-volume-flow, .il-volume-pulse, .il-volume-press, .il-volume-ride, .il-volume-glow, .il-volume-fill, .il-volume-breathe, .il-volume-cursor, .il-volume-tap, .il-volume-cross, .il-volume-tip, .il-volume-before, .il-volume-after, .il-volume-pill { animation: none; }
}
`;

const id = "il-volume";

const x = (i: number) => 84 + i * 11.5;

const cards = [
  { key: "a", product: products[2], shape: (t: number) => Math.pow(t, 0.55), today: 15, sweet: 6 },
  { key: "b", product: products[3], shape: (t: number) => 3 * t * t - 2 * t * t * t, today: 16, sweet: 7 },
].map((deal) => {
  const y = (i: number) => 216 - 84 * deal.shape(1 - i / 20);
  const pts = Array.from({ length: 21 }, (_, i) => `${x(i)},${y(i)}`);
  const span = pts.slice(deal.sweet, deal.today + 1);
  return {
    ...deal,
    pts: pts.join(" "),
    tx: x(deal.today),
    ty: y(deal.today),
    area: `M${x(deal.sweet)},222 L${span.join(" L")} L${x(deal.today)},222 Z`,
    ride: { offsetPath: `path("M${[...span].reverse().join(" L")}")` },
  };
});

type Deal = (typeof cards)[number];

function Tag({ x, y, anchor = "start", children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; children: ReactNode }) {
  return (
    <Text x={x} y={y} size={9} color={ink.faint} family={font.mono} anchor={anchor}>
      {children}
    </Text>
  );
}

function Panel({ deal, layer }: { deal: Deal; layer: string }) {
  const { tx, ty, ride } = deal;
  return (
    <g className={`il-volume-${layer} il-volume-${deal.key}`}>
      <g className="il-volume-deck">
        <g className="il-volume-lift">
          <Card id={id} x={44} y={34} w={312} h={214}>
            <Text x={66} y={62} size={13}>{deal.product}</Text>
            <Tag x={66} y={80}>EVERYDAY PRICE · VOLUME</Tag>
            <path d="M80 100V222H330" fill="none" stroke={ink.edge} />
            <path d={[130, 176, 222, 268].map((v) => `M${v} 222v3`).concat([132, 162, 192].map((v) => `M77 ${v}h3`)).join("")} stroke={ink.edgeSoft} />
            <g clipPath={`url(#${id}-${deal.key}-area)`}>
              <rect className="il-volume-fill il-volume-ride" style={ride} x={0} y={-150} width={200} height={300} fill="#ffffff" fillOpacity={0.14} />
            </g>
            <polyline points={deal.pts} fill="none" stroke={ink.soft} strokeWidth={1.4} />
            <g className="il-volume-cross">
              <path className="il-volume-flow" d={`M${tx} ${ty + 5}V222`} stroke="#ffffff" strokeOpacity={0.35} />
              <g clipPath={`url(#${id}-plot)`}>
                <g className="il-volume-ride" style={ride}>
                  <path className="il-volume-flow" d="M0 5V120" stroke="#ffffff" strokeOpacity={0.35} />
                </g>
              </g>
            </g>
            <circle className="il-volume-pulse" cx={tx} cy={ty} r={4} fill="none" stroke={ink.warn} />
            <circle className="il-volume-press" cx={tx} cy={ty} r={6} fill="none" stroke="#ffffff" />
            <circle cx={tx} cy={ty} r={4} fill={ink.warn} />
            <Tag x={tx + 9} y={ty - 8}>TODAY</Tag>
            <g className="il-volume-glow il-volume-ride" style={ride}>
              <g className="il-volume-breathe">
                <Glow id={id} cx={0} cy={0} r={4} />
              </g>
            </g>
            <Tag x={66} y={112} anchor="end">VOL</Tag>
            <Tag x={330} y={238} anchor="end">PRICE</Tag>
            <g className="il-volume-ride" style={ride}>
              <g className="il-volume-tip">
                <g className="il-volume-bob">
                  <Card id={id} x={-70} y={-60} w={140} h={24} r={8} hi>
                    <g className="il-volume-before">
                      <Text x={0} y={-45} size={9} color={ink.soft} anchor="middle">Today · volume held back</Text>
                    </g>
                    <g className="il-volume-after">
                      <Text x={0} y={-45} size={9} anchor="middle">Volume returns</Text>
                    </g>
                  </Card>
                </g>
              </g>
              <g className="il-volume-cursor">
                <path className="il-volume-tap" d="M0 0V17L4.5 12.9 7.5 19.3 10.3 18.1 7.3 11.8H13.6Z" fill="#ffffff" stroke="rgba(0,0,0,0.35)" strokeWidth={0.7} strokeLinejoin="round" filter={`url(#${id}-cursor-shadow)`} />
              </g>
            </g>
            <rect className="il-volume-dim" x={44} y={34} width={312} height={214} rx={14} fill="#0b0b0c" />
          </Card>
        </g>
      </g>
    </g>
  );
}

export function Volume() {
  return (
    <Scene id={id} label="Price against volume, with today's price holding volume back">
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-plot`}>
          <rect x={80} y={100} width={250} height={122} />
        </clipPath>
        {cards.map((deal) => (
          <clipPath key={deal.key} id={`${id}-${deal.key}-area`}>
            <path d={deal.area} />
          </clipPath>
        ))}
        <filter id={`${id}-cursor-shadow`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.6" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>
      <g className="il-volume-float">
        {["back", "front"].map((layer) => cards.map((deal) => <Panel key={`${layer}-${deal.key}`} deal={deal} layer={layer} />))}
      </g>
      <g className="il-volume-pill">
        <g className="il-volume-bob">
          <Pill x={110} y={266} text="Price is holding volume back" dot={ink.warn} />
        </g>
      </g>
    </Scene>
  );
}
