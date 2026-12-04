import { Bubble, Card, Dashed, Glow, Icon, Mark, Rule, Scene, Text, font, ink, io, out, products } from "../Glass";

const turn = 5;
const cycle = turn * 3;
const step = 0.35;
const at = (s: number) => `${+((s / cycle) * 100).toFixed(3)}%`;
const on = (s: number) => `${+((s / turn) * 100).toFixed(3)}%`;
const deal = `${cycle}s ${io} infinite`;
const tick = `${turn}s ${io} infinite`;

const slots = {
  top: { transform: "translate(0px, 0px) rotate(0deg) scale(1)", shade: 0 },
  mid: { transform: "translate(0px, -10px) rotate(1.5deg) scale(0.95)", shade: 0.55 },
  back: { transform: "translate(0px, -20px) rotate(3deg) scale(0.9)", shade: 0.7 },
} as const;

type Slot = keyof typeof slots;

const gone = "translate(150px, 340px) rotate(8deg) scale(1)";
const fling = "cubic-bezier(.5,0,.75,0)";

const css = `
.il-shortlist-flow path { animation: il-shortlist-flow 1.5s linear infinite; }
.il-shortlist-near { animation: il-shortlist-near 5s ${io} infinite; }
.il-shortlist-far { animation: il-shortlist-far 7.5s ${io} infinite; }
.il-shortlist-rock { transform-box: view-box; transform-origin: 204px 150px; animation: il-shortlist-rock 7.5s ${io} infinite; }
.il-shortlist-deck { transform-box: view-box; transform-origin: 204px 150px; animation: il-shortlist-deck ${deal}; }
.il-shortlist-top { animation: il-shortlist-top ${cycle}s linear infinite; }
.il-shortlist-mid { animation: il-shortlist-mid ${cycle}s linear infinite; }
.il-shortlist-back { animation: il-shortlist-back ${cycle}s linear infinite; }
.il-shortlist-shade { animation: il-shortlist-shade ${deal}; }
.il-shortlist-value { animation: il-shortlist-value ${deal}; }
.il-shortlist-skeleton { opacity: 0; animation: il-shortlist-skeleton ${deal}; }
.il-shortlist-pulse { animation: il-shortlist-pulse 1s ${io} infinite alternate; }
.il-shortlist-send { transform-box: fill-box; transform-origin: center; animation: il-shortlist-send ${deal}; }
.il-shortlist-label { animation: il-shortlist-label ${deal}; }
.il-shortlist-sent { opacity: 0; animation: il-shortlist-sent ${deal}; }
.il-shortlist-glint { opacity: 0; animation: il-shortlist-glint ${deal}; }
.il-shortlist-emit { transform-box: fill-box; transform-origin: center; animation: il-shortlist-emit ${tick}; }
.il-shortlist-halo { opacity: 0; animation: il-shortlist-halo ${tick}; }
.il-shortlist-dot { opacity: 0; offset-rotate: 0deg; animation: il-shortlist-dot ${tick}; }
.il-shortlist-cursor { opacity: 0; animation: il-shortlist-cursor ${tick}; }
.il-shortlist-tap { animation: il-shortlist-tap ${tick}; }
.il-shortlist-ring { opacity: 0; transform-box: fill-box; transform-origin: center; animation: il-shortlist-ring ${tick}; }
@keyframes il-shortlist-flow { to { stroke-dashoffset: -14; } }
@keyframes il-shortlist-near { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(1.5px, -4px); } }
@keyframes il-shortlist-far { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-0.5px, -2px); } }
@keyframes il-shortlist-rock {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-2px) rotate(-1deg); }
  75% { transform: translateY(1.5px) rotate(1deg); }
}
@keyframes il-shortlist-deck {
  0%, ${at(1.9)} { transform: ${slots.top.transform}; animation-timing-function: ${fling}; }
  ${at(2.5)} { transform: ${gone}; }
  ${at(2.51)}, ${at(7.3)} { transform: ${slots.back.transform}; }
  ${at(7.9)}, ${at(12.3)} { transform: ${slots.mid.transform}; }
  ${at(12.9)}, 100% { transform: ${slots.top.transform}; }
}
@keyframes il-shortlist-top { 0%, ${at(2.49)} { opacity: 1; } ${at(2.5)}, ${at(12.89)} { opacity: 0; } ${at(12.9)}, 100% { opacity: 1; } }
@keyframes il-shortlist-mid { 0%, ${at(7.89)} { opacity: 0; } ${at(7.9)}, ${at(12.9)} { opacity: 1; } ${at(12.91)}, 100% { opacity: 0; } }
@keyframes il-shortlist-back { 0%, ${at(2.6)} { opacity: 0; } ${at(3)}, ${at(7.9)} { opacity: 1; } ${at(7.91)}, 100% { opacity: 0; } }
@keyframes il-shortlist-shade {
  0%, ${at(2.5)} { opacity: 0; }
  ${at(2.51)}, ${at(7.3)} { opacity: ${slots.back.shade}; }
  ${at(7.9)}, ${at(12.3)} { opacity: ${slots.mid.shade}; }
  ${at(12.9)}, 100% { opacity: 0; }
}
@keyframes il-shortlist-value {
  0%, ${at(2.5)} { opacity: 1; transform: translateY(0); }
  ${at(2.51)}, ${at(13.5)} { opacity: 0; transform: translateY(3px); animation-timing-function: ${out}; }
  ${at(13.85)}, 100% { opacity: 1; transform: translateY(0); }
}
@keyframes il-shortlist-skeleton { 0%, ${at(2.5)} { opacity: 0; } ${at(2.51)}, ${at(13.5)} { opacity: 1; } ${at(13.7)}, 100% { opacity: 0; } }
@keyframes il-shortlist-pulse { from { opacity: 1; } to { opacity: 0.45; } }
@keyframes il-shortlist-send { 0%, ${at(0.85)}, ${at(1.15)}, 100% { transform: scale(1); } ${at(0.97)} { transform: scale(0.96); } }
@keyframes il-shortlist-label { 0%, ${at(1.05)} { opacity: 1; } ${at(1.2)}, ${at(12)} { opacity: 0; } ${at(12.1)}, 100% { opacity: 1; } }
@keyframes il-shortlist-sent {
  0%, ${at(1.1)} { opacity: 0; transform: translateY(3px); animation-timing-function: ${out}; }
  ${at(1.45)}, ${at(2.5)} { opacity: 1; transform: translateY(0); }
  ${at(2.51)}, 100% { opacity: 0; transform: translateY(3px); }
}
@keyframes il-shortlist-glint { 0%, ${at(1)} { opacity: 0; } ${at(1.25)}, ${at(2.5)} { opacity: 1; } ${at(2.51)}, 100% { opacity: 0; } }
@keyframes il-shortlist-emit { 0%, ${on(2.8)}, ${on(3.3)}, 100% { transform: scale(1); } ${on(2.95)} { transform: scale(1.08); } }
@keyframes il-shortlist-halo { 0%, ${on(2.8)}, ${on(3.4)}, 100% { opacity: 0; } ${on(2.95)} { opacity: 1; } }
@keyframes il-shortlist-dot {
  0%, ${on(2.9)} { opacity: 0; offset-distance: 0%; }
  ${on(3)} { opacity: 1; }
  ${on(3.5)} { opacity: 1; offset-distance: 100%; }
  ${on(3.65)}, 100% { opacity: 0; offset-distance: 100%; }
}
@keyframes il-shortlist-cursor {
  0% { opacity: 0; transform: translate(296px, 282px); animation-timing-function: ${out}; }
  ${on(0.8)}, ${on(1.15)} { opacity: 1; transform: translate(209px, 238px); }
  ${on(1.9)}, 100% { opacity: 0; transform: translate(268px, 280px); }
}
@keyframes il-shortlist-tap { 0%, ${on(0.85)}, ${on(1.1)}, 100% { transform: scale(1); } ${on(0.95)} { transform: scale(0.86); } }
@keyframes il-shortlist-ring {
  0%, ${on(0.93)} { opacity: 0; transform: scale(0.4); animation-timing-function: ${out}; }
  ${on(1.02)} { opacity: 1; }
  ${on(1.6)}, 100% { opacity: 0; transform: scale(1.6); }
}
@media (prefers-reduced-motion: reduce) {
  .il-shortlist-flow path, .il-shortlist-near, .il-shortlist-far, .il-shortlist-rock, .il-shortlist-deck, .il-shortlist-top,
  .il-shortlist-mid, .il-shortlist-back, .il-shortlist-shade, .il-shortlist-value, .il-shortlist-skeleton,
  .il-shortlist-pulse, .il-shortlist-send, .il-shortlist-label, .il-shortlist-sent, .il-shortlist-glint, .il-shortlist-emit,
  .il-shortlist-halo, .il-shortlist-dot, .il-shortlist-cursor, .il-shortlist-tap, .il-shortlist-ring { animation: none; }
}
`;

const decks = [
  { title: "Spring · Beauty", items: products, values: ["40%", "3 for 2", "hold", "30%"], slot: "top", shift: 0 },
  {
    title: "Summer · Home",
    items: ["Linen bedding set", "Ceramic dinnerware", "Scented candles", "Bath towels"],
    values: ["30%", "3 for 2", "hold", "40%"],
    slot: "mid",
    shift: 10,
  },
  {
    title: "Autumn · Fashion",
    items: ["Wool coats", "Knitwear", "Leather boots", "Denim"],
    values: ["3 for 2", "40%", "30%", "hold"],
    slot: "back",
    shift: 5,
  },
] as const;

type Deck = (typeof decks)[number];

const layers = ["back", "mid", "top"] as const;

const inputs = [
  { cx: 56, cy: 92, icon: "calendar", d: "M70 74 Q120 40 150 70", to: "Q205 100 266 111", depth: "near", pace: 5 },
  { cx: 348, cy: 82, icon: "bars", d: "M336 64 Q300 34 262 66", to: "Q285 105 268 139", depth: "far", pace: 5 },
  { cx: 46, cy: 196, icon: "tag", d: "M58 214 Q100 250 140 214", to: "Q200 175 269 167", depth: "far", pace: 7.5 },
  { cx: 356, cy: 180, icon: "file", d: "M346 196 Q310 232 270 210", to: "Q290 204 270 195", depth: "near", pace: 7.5 },
] as const;

const delay = (s: number) => ({ animationDelay: `${s}s` });

const face = { x: 112, y: 30, width: 184, height: 240, rx: 14 } as const;

function Sheet({ deck, live }: { deck: Deck; live: boolean }) {
  const lag = delay(-deck.shift);
  const play = (name: string) => (live ? `il-shortlist-${name}` : undefined);
  return (
    <>
      <Mark x={128} y={48} size={10} />
      <Text x={144} y={56} size={9} color={ink.soft}>The shortlist</Text>
      <Text x={128} y={84} size={21} family={font.serif}>{deck.title}</Text>
      {deck.items.map((name, i) => (
        <g key={name}>
          <Rule x1={128} x2={280} y={100 + i * 28} />
          <Text x={128} y={118 + i * 28} size={9}>{name}</Text>
          <g className={play("skeleton")} style={delay(i * step - deck.shift)}>
            <rect className="il-shortlist-pulse" x={252} y={110.5 + i * 28} width={28} height={9} rx={4.5} fill="#ffffff" fillOpacity={0.08} />
          </g>
          {live && (
            <g className="il-shortlist-value" style={delay(i * step - deck.shift)}>
              <Text x={280} y={118 + i * 28} size={9} color={ink.soft} family={font.mono} anchor="end">{deck.values[i]}</Text>
            </g>
          )}
        </g>
      ))}
      <g className={play("send")} style={lag}>
        <rect x={128} y={222} width={152} height={26} rx={13} fill="#3a3a40" stroke={ink.edge} />
        {live && <rect className="il-shortlist-glint" style={lag} x={128} y={222} width={152} height={26} rx={13} fill="#ffffff" fillOpacity={0.09} />}
        <g className={play("label")} style={lag}>
          <Text x={204} y={239} size={9.5} anchor="middle">Send to plan</Text>
        </g>
        {live && (
          <g className="il-shortlist-sent" style={lag}>
            <Icon name="check" x={193} y={235.5} size={10} />
            <Text x={201} y={239} size={9.5}>Sent</Text>
          </g>
        )}
      </g>
    </>
  );
}

export function Shortlist() {
  const id = "il-shortlist";
  return (
    <Scene id={id} label="The shortlist for Spring Beauty, ready to send to the plan">
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x={-40} y={-40} width={480} height={360} />
        </clipPath>
        <filter id={`${id}-cursor`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>
      <g className="il-shortlist-flow">
        {inputs.map(({ d }) => (
          <Dashed key={d} d={d} />
        ))}
      </g>
      {inputs.map(({ cx, cy, icon, depth, pace }, i) => (
        <g key={icon} className={`il-shortlist-${depth}`} style={{ animationDuration: `${pace}s` }}>
          <g className="il-shortlist-emit" style={delay(i * step)}>
            <Bubble id={id} cx={cx} cy={cy} icon={icon} />
            <circle className="il-shortlist-halo" style={delay(i * step)} cx={cx} cy={cy} r={18} fill="none" stroke="#ffffff" strokeOpacity={0.45} />
          </g>
        </g>
      ))}
      <g className="il-shortlist-rock" clipPath={`url(#${id}-frame)`}>
        {layers.map((layer: Slot) =>
          decks.map((deck) => (
            <g key={`${layer}-${deck.title}`} className="il-shortlist-deck" style={{ ...delay(-deck.shift), transform: slots[deck.slot].transform }}>
              <g className={`il-shortlist-${layer}`} style={{ ...delay(-deck.shift), opacity: deck.slot === layer ? 1 : 0 }}>
                <Card id={id} x={face.x} y={face.y} w={face.width} h={face.height} r={face.rx} rotate={-3} hi>
                  <Sheet deck={deck} live={layer === "top"} />
                  {layer !== "top" && (
                    <rect className="il-shortlist-shade" style={{ ...delay(-deck.shift), opacity: slots[deck.slot].shade }} {...face} fill="#0b0b0c" />
                  )}
                </Card>
              </g>
            </g>
          )),
        )}
      </g>
      {inputs.map(({ d, to, icon }, i) => (
        <g key={icon} className="il-shortlist-dot" style={{ ...delay(i * step), offsetPath: `path('${d} ${to}')` }}>
          <Glow id={id} cx={0} cy={0} r={2.2} />
        </g>
      ))}
      <circle className="il-shortlist-ring" cx={209} cy={238} r={10} fill="none" stroke="#ffffff" strokeOpacity={0.55} />
      <g className="il-shortlist-cursor">
        <path
          className="il-shortlist-tap"
          d="M0 0V16.5L4.1 12.5L7.1 19L9.9 17.8L6.9 11.4H12.5Z"
          fill="#ffffff"
          stroke="rgba(0,0,0,0.35)"
          strokeWidth={0.9}
          strokeLinejoin="round"
          filter={`url(#${id}-cursor)`}
        />
      </g>
    </Scene>
  );
}
