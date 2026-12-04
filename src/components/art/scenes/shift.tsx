import { Bubble, Card, Glow, Node, Pill, Scene, Text, font, ink, io, out, products } from "../Glass";

const trace = "M72 126 V142 Q72 150 80 150 H170";
const branch = "M170 168 H118 Q110 168 110 176 V200";
const play = (name: string, length: string, ease = io) => `animation: il-shift-${name} ${length} ${ease} infinite;`;

const items = [
  { name: products[2], region: "Beauty · UK", week: 26 },
  { name: products[1], region: "Beauty · UAE", week: 12 },
  { name: products[0], region: "Beauty · KSA", week: 8 },
  { name: products[3], region: "Beauty · UK", week: 20 },
] as const;

const offsets = [0, 96, 192, -96];

const slots = items.map((item, i) => {
  const turn = (i + 3) % 4;
  return { ...item, focus: turn === 0, hidden: turn === 2, y: offsets[turn], delay: { animationDelay: `${turn * 5 - 20}s` } };
});

const motion = `
.il-shift-item { ${play("item", "20s")} }
.il-shift-lift { ${play("lift", "20s")} }
.il-shift-shade { ${play("shade", "20s")} }
.il-shift-tag { ${play("tag", "20s")} }
.il-shift-moved { ${play("moved", "20s")} }
.il-shift-pill { ${play("pill", "20s")} }
.il-shift-which { ${play("which", "20s", "linear")} }
.il-shift-line { ${play("line", "5s")} }
.il-shift-dot { offset-path: path("${trace}"); offset-distance: 100%; offset-rotate: 0deg; ${play("dot", "5s")} }
.il-shift-week { ${play("week", "5s")} }
.il-shift-branch { ${play("branch", "5s")} }
.il-shift-hop { offset-path: path("${branch}"); offset-rotate: 0deg; ${play("hop", "5s")} }
.il-shift-flow { ${play("flow", "1s", "linear")} }
.il-shift-halo { transform-box: fill-box; transform-origin: center; opacity: 0; ${play("halo", "5s", "ease-in-out")} }
.il-shift-drift { transform-box: view-box; transform-origin: 272px 150px; ${play("drift", "20s", "ease-in-out")} }
.il-shift-bob { ${play("bob", "2.5s", "ease-in-out")} }
@keyframes il-shift-item { 0%, 5% { transform: translateY(0); } 10%, 30% { transform: translateY(-96px); } 35% { transform: translateY(-192px); } 55% { transform: translateY(192px); } 60%, 80% { transform: translateY(96px); } 85%, 100% { transform: translateY(0); } 0%, 35.5% { opacity: 1; } 35.6%, 54.5% { opacity: 0; } 54.6%, 100% { opacity: 1; } }
@keyframes il-shift-lift { 0%, 5% { transform: translateY(-3px); } 7.5%, 82.5% { transform: translateY(0); } 85%, 100% { transform: translateY(-3px); } }
@keyframes il-shift-shade { 0%, 5% { opacity: 0; } 7.5%, 82.5% { opacity: .55; } 85%, 100% { opacity: 0; } }
@keyframes il-shift-tag { 0%, 3.75% { opacity: 0; transform: translateY(3px); } 5%, 92% { opacity: 1; transform: translateY(0); } 93.25%, 100% { opacity: 0; transform: translateY(-3px); } }
@keyframes il-shift-moved { 0%, 2.5% { opacity: 1; transform: translateY(0); } 3.75% { opacity: 0; transform: translateY(-3px); } 90%, 93.25% { opacity: 0; transform: translateY(3px); animation-timing-function: ${out}; } 94.5%, 100% { opacity: 1; transform: translateY(0); } }
@keyframes il-shift-pill { 0%, 2.5% { opacity: 1; transform: translateY(0); } 4.5%, 94.5% { opacity: 0; transform: translateY(6px); animation-timing-function: ${out}; } 97.5%, 100% { opacity: 1; transform: translateY(0); } }
@keyframes il-shift-which { 0%, 7.4% { opacity: 1; } 7.5%, 82.4% { opacity: 0; } 82.5%, 100% { opacity: 1; } }
@keyframes il-shift-line { 0%, 10% { stroke-dashoffset: 0; } 20%, 40% { stroke-dashoffset: 1; } 52%, 100% { stroke-dashoffset: 0; } }
@keyframes il-shift-dot { 0%, 10% { offset-distance: 100%; opacity: 1; } 18% { offset-distance: 100%; opacity: 0; } 20%, 40% { offset-distance: 0%; opacity: 0; } 43% { opacity: 1; } 52%, 100% { offset-distance: 100%; opacity: 1; } }
@keyframes il-shift-week { 0%, 14% { opacity: 1; transform: translateX(0); } 20%, 52% { opacity: 0; transform: translateX(24px); animation-timing-function: ${out}; } 60%, 100% { opacity: 1; transform: translateX(0); } }
@keyframes il-shift-branch { 0%, 8% { stroke-dashoffset: 0; } 14%, 60% { stroke-dashoffset: 1; } 68%, 100% { stroke-dashoffset: 0; } }
@keyframes il-shift-hop { 0%, 60% { offset-distance: 0%; opacity: 0; } 61% { opacity: 1; } 68% { offset-distance: 100%; opacity: 1; } 72%, 100% { offset-distance: 100%; opacity: 0; } }
@keyframes il-shift-flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -7; } }
@keyframes il-shift-halo { 0%, 100% { opacity: 0; transform: scale(.92); } 50% { opacity: .55; transform: scale(1.04); } }
@keyframes il-shift-drift { 0%, 100% { transform: translateY(0) rotate(0deg); } 30% { transform: translateY(-2px) rotate(-.4deg); } 70% { transform: translateY(1.5px) rotate(.3deg); } }
@keyframes il-shift-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.5px); } }
@media (prefers-reduced-motion: reduce) {
  [class*="il-shift-"] { animation: none; }
}
`;

function Flow({ d }: { d: string }) {
  return <path d={d} className="il-shift-flow" fill="none" stroke="#ffffff" strokeOpacity={0.4} strokeDasharray="3 4" />;
}

function Reveal({ id, d, className }: { id: string; d: string; className: string }) {
  return (
    <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={400} height={300}>
      <path d={d} className={className} fill="none" stroke="#ffffff" strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={0} />
    </mask>
  );
}

export function Shift() {
  const id = "il-shift";
  return (
    <Scene id={id} label="A promotion traced back to sales borrowed from the following week">
      <style>{motion}</style>
      <defs>
        <Reveal id={`${id}-reveal`} d={trace} className="il-shift-line" />
        <Reveal id={`${id}-reach`} d={branch} className="il-shift-branch" />
        <clipPath id={`${id}-list`}>
          <rect y={12} width={400} height={276} />
        </clipPath>
      </defs>
      <circle cx={72} cy={96} r={82} className="il-shift-halo" fill={`url(#${id}-glow)`} />
      <g className="il-shift-bob">
        <Node id={id} cx={72} cy={96} />
      </g>
      <g mask={`url(#${id}-reveal)`}>
        <Flow d={trace} />
      </g>
      <g mask={`url(#${id}-reach)`}>
        <Flow d={branch} />
      </g>
      <g className="il-shift-week">
        <Card id={id} x={24} y={200} w={116} h={40}>
          {slots.map((item) => (
            <g key={item.name} className="il-shift-which" style={item.delay} opacity={item.focus ? 1 : 0}>
              <Text x={38} y={217} size={11}>{`Week ${item.week + 1}`}</Text>
            </g>
          ))}
          <Text x={38} y={231} size={9} color={ink.muted} family={font.mono}>PULLED FORWARD</Text>
        </Card>
      </g>
      {slots.map((item) => (
        <g key={item.name} className="il-shift-pill" style={item.delay} opacity={item.focus ? 1 : 0}>
          <g className="il-shift-bob">
            <Pill x={24} y={250} text={`Borrowed from week ${item.week + 1}`} icon="layers" />
          </g>
        </g>
      ))}
      <g clipPath={`url(#${id}-list)`}>
        <g className="il-shift-drift">
          {slots.map((item) => (
            <g key={item.name} className="il-shift-item" style={item.delay} transform={`translate(0 ${item.y})`} opacity={item.hidden ? 0 : 1}>
              <g className="il-shift-lift" style={item.delay} transform={item.focus ? "translate(0 -3)" : undefined}>
                <Card id={id} x={170} y={118} w={204} h={64} hi>
                  <Bubble id={id} cx={194} cy={150} icon="tag" r={12} />
                  <Text x={216} y={141} size={11.5}>{item.name}</Text>
                  <Text x={216} y={155} size={9} color={ink.muted}>{item.region}</Text>
                  <g className="il-shift-tag" style={item.delay} opacity={item.focus ? 0 : 1}>
                    <Text x={216} y={170} size={9} color={ink.muted} family={font.mono}>{`WEEK ${item.week} · PROMO`}</Text>
                  </g>
                  <g className="il-shift-moved" style={item.delay} opacity={item.focus ? 1 : 0}>
                    <Text x={216} y={170} size={9} family={font.mono}>MOVED, NOT LIFTED</Text>
                  </g>
                </Card>
                <rect x={170} y={118} width={204} height={64} rx={14} fill="#0b0b0c" className="il-shift-shade" style={item.delay} opacity={item.focus ? 0 : 0.55} />
              </g>
            </g>
          ))}
        </g>
      </g>
      <g className="il-shift-dot">
        <Glow id={id} cx={0} cy={0} r={3} />
      </g>
      <g className="il-shift-hop" opacity={0}>
        <Glow id={id} cx={0} cy={0} r={2.5} />
      </g>
    </Scene>
  );
}
