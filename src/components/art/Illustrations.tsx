import { Bubble, Card, Dashed, Glow, Grain, Icon, Label, Mark, Node, Pill, Rule, Scene, Spark, Text, font, ink, products } from "./Glass";
import { Depth } from "./scenes/depth";
import { Shift } from "./scenes/shift";
import { MarginTrio } from "./scenes/margin";
import { Volume } from "./scenes/volume";
import { Shortlist } from "./scenes/shortlist";
import { Lands } from "./scenes/lands";

function Measure() {
  const id = "il-measure";
  const cards = [
    { x: 118, y: 40, name: "Autumn · Fashion", r: -6, dim: true },
    { x: 104, y: 72, name: "Summer · Home", r: -6, dim: true },
    { x: 90, y: 108, name: "Spring · Beauty", r: -6, dim: false },
  ];
  return (
    <Scene id={id} label="Every past calendar, measured product by product">
      {cards.map((c) => (
        <Card key={c.name} id={id} x={c.x} y={c.y} w={220} h={118} rotate={c.r} dim={c.dim} hi={!c.dim}>
          <Mark x={c.x + 18} y={c.y + 18} size={10} />
          <Label x={c.x + 200} y={c.y + 26} anchor="end">CALENDAR</Label>
          <Text x={c.x + 18} y={c.y + 62} size={20} family={font.serif}>{c.name}</Text>
          <Text x={c.x + 18} y={c.y + 80} size={8.5} color={ink.muted}>Measured · product by product</Text>
        </Card>
      ))}
      <Pill x={222} y={234} text="Finance approved" icon="check" />
      <Node id={id} cx={150} cy={258} r={18} />
    </Scene>
  );
}

function Predict() {
  const id = "il-predict";
  const options = [
    { y: 34, depth: "30%", values: [0.3, 0.35, 0.45, 0.42, 0.4], best: false },
    { y: 112, depth: "40%", values: [0.3, 0.4, 0.62, 0.7, 0.66], best: true },
    { y: 190, depth: "3 for 2", values: [0.3, 0.5, 0.42, 0.3, 0.25], best: false },
  ];
  return (
    <Scene id={id} label="Three options predicted, with the best one highlighted">
      <Node id={id} cx={70} cy={150} />
      {options.map((o) => (
        <g key={o.depth}>
          <Dashed d={`M100 150 C140 150 140 ${o.y + 38} 176 ${o.y + 38}`} opacity={o.best ? 0.55 : 0.25} />
          <Card id={id} x={184} y={o.y} w={190} h={76} hi={o.best} dim={!o.best}>
            <Label x={198} y={o.y + 22}>DEPTH</Label>
            <Text x={198} y={o.y + 46} size={16} family={font.mono}>{o.depth}</Text>
            <Spark id={id} x={276} y={o.y + 22} w={84} h={36} values={o.values} />
          </Card>
        </g>
      ))}
      <Pill x={22} y={206} text="Best for margin" icon="check" />
    </Scene>
  );
}

function Levers() {
  const id = "il-levers";
  const tiles = [
    { x: 92, y: 70, r: -12, icon: "clock" },
    { x: 228, y: 34, r: 10, icon: "tag" },
    { x: 54, y: 150, r: 8, icon: "bag" },
    { x: 282, y: 126, r: -10, icon: "percent" },
  ] as const;
  return (
    <Scene id={id} label="Timing, price, mechanic and depth weighed into one decision">
      <Dashed d="M60 196 Q130 274 200 224 Q270 274 340 174" />
      {tiles.map((t) => (
        <g key={t.icon}>
          <Dashed d={`M${t.x + 30} ${t.y + 64} Q${(t.x + 230) / 2} 234 200 236`} opacity={0.18} />
          <circle cx={t.x + 30} cy={t.y + 70} r={2.5} fill="none" stroke={ink.faint} />
          <Card id={id} x={t.x} y={t.y} w={60} h={60} r={14} rotate={t.r}>
            <Icon name={t.icon} x={t.x + 30} y={t.y + 30} size={20} />
          </Card>
        </g>
      ))}
      <Node id={id} cx={200} cy={236} r={22} />
    </Scene>
  );
}

function Objective({ id, active }: { id: string; active: 0 | 1 | 2 }) {
  const items = ["Revenue", "Margin", "Clear stock"];
  return (
    <g>
      <rect x={86} y={22} width={228} height={30} rx={15} fill="#18181b" stroke={ink.edge} />
      {items.map((it, i) => (
        <g key={it}>
          {i === active && <rect x={90 + i * 74} y={26} width={72} height={22} rx={11} fill={`url(#${id}-hi)`} stroke="rgba(255,255,255,0.25)" />}
          <Text x={126 + i * 74} y={41} size={9.5} color={i === active ? ink.fg : ink.faint} anchor="middle">{it}</Text>
        </g>
      ))}
    </g>
  );
}

function Protect() {
  const id = "il-protect";
  const rows = [
    [products[0], "50%", "30%"],
    [products[1], "40%", "30%"],
    [products[2], "40%", "40%"],
  ] as const;
  return (
    <Scene id={id} label="Margin plan cutting discount depth that buys nothing">
      <Objective id={id} active={1} />
      <Card id={id} x={50} y={72} w={300} h={156}>
        <Text x={70} y={100} size={18} family={font.serif}>Margin plan</Text>
        <Label x={330} y={100} anchor="end">LAST · NEXT</Label>
        {rows.map(([name, last, next], i) => (
          <g key={name}>
            <Rule x1={70} x2={330} y={114 + i * 34} />
            <Text x={70} y={136 + i * 34} size={10}>{name}</Text>
            <Text x={286} y={136 + i * 34} size={9.5} color={ink.faint} family={font.mono} anchor="end">{last}</Text>
            {last !== next && <path d={`M266 ${132 + i * 34}H287`} stroke={ink.warn} strokeOpacity={0.8} />}
            <Text x={330} y={136 + i * 34} size={9.5} family={font.mono} anchor="end">{next}</Text>
          </g>
        ))}
      </Card>
      <Pill x={106} y={246} text="Depth that bought nothing, cut" icon="check" />
    </Scene>
  );
}

function Grow() {
  const id = "il-grow";
  return (
    <Scene id={id} label="Revenue plan where the extra sales are real, not borrowed">
      <Objective id={id} active={0} />
      <Card id={id} x={50} y={72} w={300} h={156}>
        <Text x={70} y={100} size={18} family={font.serif}>Revenue plan</Text>
        <Label x={330} y={100} anchor="end">SALES</Label>
        <path d="M70 196H330" stroke="#ffffff" strokeOpacity={0.25} strokeDasharray="3 4" />
        <Label x={70} y={212}>WOULD HAVE SOLD ANYWAY</Label>
        <Spark id={id} x={70} y={118} w={260} h={80} values={[0.03, 0.05, 0.12, 0.2, 0.34, 0.42, 0.55, 0.68, 0.8]} />
        <Glow id={id} cx={330} cy={134} r={4} />
      </Card>
      <Pill x={118} y={246} text="Extra sales, not borrowed" icon="trend" />
    </Scene>
  );
}

function Clear() {
  const id = "il-clear";
  const stock = [0.95, 0.82, 0.68, 0.52, 0.36, 0.2, 0.06];
  return (
    <Scene id={id} label="Stock plan clearing a line before the season ends">
      <Objective id={id} active={2} />
      <Card id={id} x={50} y={72} w={300} h={156}>
        <Text x={70} y={100} size={18} family={font.serif}>Clearance plan</Text>
        <Label x={330} y={100} anchor="end">STOCK ON HAND</Label>
        {stock.map((v, i) => (
          <rect key={v} x={74 + i * 37} y={206 - v * 82} width={24} height={v * 82} rx={4} fill="#ffffff" fillOpacity={0.08 + v * 0.18} stroke={ink.edgeSoft} />
        ))}
        <path d="M70 208H330" stroke={ink.edge} />
      </Card>
      <Pill x={130} y={246} text="Cleared, from a shorter list" icon="box" />
    </Scene>
  );
}

function Retail() {
  const id = "il-retail";
  const markets = ["UK", "UAE", "KSA"];
  const marks = [[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  return (
    <Scene id={id} label="Products by market, each measured on its own">
      <Card id={id} x={56} y={30} w={288} h={236}>
        <Text x={76} y={60} size={18} family={font.serif}>Product by product</Text>
        {markets.map((m, i) => (
          <Label key={m} x={248 + i * 34} y={86} anchor="middle">{m}</Label>
        ))}
        {products.map((p, r) => (
          <g key={p}>
            <Rule x1={76} x2={324} y={96 + r * 40} />
            <Text x={76} y={122 + r * 40} size={10}>{p}</Text>
            {marks[r].map((on, c) =>
              on ? <Glow key={markets[c]} id={id} cx={248 + c * 34} cy={118 + r * 40} r={3} /> : <circle key={markets[c]} cx={248 + c * 34} cy={118 + r * 40} r={3} fill="none" stroke={ink.faint} />,
            )}
          </g>
        ))}
      </Card>
    </Scene>
  );
}

function Answers() {
  const id = "il-answers";
  return (
    <Scene id={id} label="A question answered with products, mechanic and depth">
      <rect x={150} y={22} width={214} height={34} rx={17} fill="#1a1a1d" stroke={ink.edge} />
      <Icon name="message" x={170} y={39} size={12} />
      <Text x={184} y={43} size={10} color={ink.soft}>What should Spring run?</Text>
      <Node id={id} cx={62} cy={116} r={20} />
      <Dashed d="M86 116H112" opacity={0.4} />
      <Card id={id} x={116} y={74} w={248} h={196} hi>
        <Text x={136} y={104} size={18} family={font.serif}>The answer</Text>
        {[["Products", "18 lines"], ["Mechanic", "% off, 3 for 2"], ["Depth", "30–40%"]].map(([k, v], i) => (
          <g key={k}>
            <Rule x1={136} x2={344} y={120 + i * 40} />
            <Label x={136} y={142 + i * 40}>{k.toUpperCase()}</Label>
            <Text x={344} y={144 + i * 40} size={10} anchor="end">{v}</Text>
          </g>
        ))}
        <Text x={136} y={254} size={8.5} color={ink.muted}>Not a dashboard to read. The call itself.</Text>
      </Card>
    </Scene>
  );
}

function Inside() {
  const id = "il-inside";
  return (
    <Scene id={id} label="The measurement running inside your own data environment">
      <rect x={40} y={34} width={320} height={210} rx={22} fill="#ffffff" fillOpacity={0.02} stroke="#ffffff" strokeOpacity={0.25} strokeDasharray="4 5" />
      <Label x={62} y={58}>YOUR ENVIRONMENT</Label>
      <Bubble id={id} cx={112} cy={142} icon="database" r={26} label="Your data" />
      <Dashed d="M140 142H178" opacity={0.45} />
      <Node id={id} cx={204} cy={142} r={24} />
      <Dashed d="M230 142H266" opacity={0.45} />
      <Bubble id={id} cx={292} cy={142} icon="file" r={26} label="Answers" />
      <Pill x={136} y={258} text="Your data does not leave" icon="lock" />
    </Scene>
  );
}

function Checkable() {
  const id = "il-checkable";
  const steps = [
    ["Method approved", "Week one, by your finance team", "file"],
    ["Baseline built", "What would have sold anyway", "wave"],
    ["Every figure traced", "Back to the data it came from", "target"],
    ["Running in the app", "Every season", "check"],
  ] as const;
  return (
    <Scene id={id} label="Method approved, baseline built, every figure traced">
      <path d="M58 30V270" stroke="#ffffff" strokeOpacity={0.15} />
      {steps.map(([title, meta, icon], i) => (
        <g key={title} opacity={i === 3 ? 0.35 : 1}>
          {i < 3 ? <Glow id={id} cx={58} cy={56 + i * 62} r={3.5} /> : <circle cx={58} cy={56 + i * 62} r={3} fill={ink.faint} />}
          <Card id={id} x={82} y={30 + i * 62} w={270} h={52} r={12}>
            <Bubble id={id} cx={106} cy={56 + i * 62} icon={icon} r={13} />
            <Text x={130} y={53 + i * 62} size={10.5}>{title}</Text>
            <Text x={130} y={67 + i * 62} size={8.5} color={ink.muted}>{meta}</Text>
          </Card>
        </g>
      ))}
    </Scene>
  );
}

function Dial() {
  const id = "il-dial";
  const cx = 200, cy = 196, r = 92;
  const ticks = Array.from({ length: 21 }, (_, i) => Math.PI + (Math.PI * i) / 20);
  const needle = Math.PI + Math.PI * 0.62;
  return (
    <Scene id={id} label="Depth as a dial, not an on and off switch">
      <Card id={id} x={60} y={40} w={280} h={200}>
        <Label x={80} y={64}>DEPTH</Label>
        {ticks.map((a, i) => (
          <path key={a} d={`M${cx + Math.cos(a) * (r - (i % 5 === 0 ? 14 : 8))} ${cy + Math.sin(a) * (r - (i % 5 === 0 ? 14 : 8))}L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`} stroke={i <= 12 ? ink.soft : ink.faint} strokeOpacity={i <= 12 ? 0.9 : 0.5} />
        ))}
        <path d={`M${cx} ${cy}L${cx + Math.cos(needle) * (r - 22)} ${cy + Math.sin(needle) * (r - 22)}`} stroke={ink.fg} strokeWidth={2} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={8} fill={`url(#${id}-node)`} stroke={ink.edge} />
        <Glow id={id} cx={cx + Math.cos(needle) * (r - 22)} cy={cy + Math.sin(needle) * (r - 22)} r={3} />
      </Card>
      <g opacity={0.4}>
        <rect x={150} y={256} width={40} height={22} rx={11} fill="#1a1a1d" stroke={ink.edge} />
        <circle cx={161} cy={267} r={7} fill={ink.faint} />
        <Text x={200} y={271} size={9.5} color={ink.faint}>On / off</Text>
        <path d="M146 267H246" stroke={ink.warn} strokeOpacity={0.7} />
      </g>
    </Scene>
  );
}

function Drift() {
  const id = "il-drift";
  const pts = [0.72, 0.7, 0.66, 0.67, 0.6, 0.58, 0.55, 0.5, 0.5, 0.46];
  return (
    <Scene id={id} label="Reference price drifting below the list price">
      <Card id={id} x={40} y={40} w={320} h={196}>
        <Text x={62} y={70} size={13}>{products[1]}</Text>
        <Label x={62} y={86}>PRICE OVER TIME</Label>
        <path d="M62 110H338" stroke="#ffffff" strokeOpacity={0.3} strokeDasharray="3 4" />
        <Label x={338} y={104} anchor="end">LIST PRICE</Label>
        <Spark id={id} x={62} y={106} w={276} h={110} values={pts} />
        <Label x={62} y={226}>REFERENCE PRICE · FROM YOUR TRADING HISTORY</Label>
        <Glow id={id} cx={338} cy={106 + 110 - 0.46 * 110} r={3.5} />
      </Card>
      <Pill x={110} y={252} text="Discount measured from here" icon="down" />
    </Scene>
  );
}

function Markdown() {
  const id = "il-markdown";
  return (
    <Scene id={id} label="A promotion and a markdown kept apart">
      <Card id={id} x={26} y={64} w={150} h={150} hi>
        <Bubble id={id} cx={56} cy={96} icon="tag" r={16} />
        <Text x={42} y={146} size={18} family={font.serif}>Promotion</Text>
        <Text x={42} y={164} size={8.5} color={ink.muted}>Planned, time-boxed</Text>
        <Label x={42} y={196}>MEASURED AS A PROMO</Label>
      </Card>
      <Card id={id} x={224} y={64} w={150} h={150}>
        <Bubble id={id} cx={254} cy={96} icon="down" r={16} />
        <Text x={240} y={146} size={18} family={font.serif}>Markdown</Text>
        <Text x={240} y={164} size={8.5} color={ink.muted}>Clearing the end of a line</Text>
        <Label x={240} y={196}>KEPT SEPARATE</Label>
      </Card>
      <circle cx={200} cy={139} r={16} fill={`url(#${id}-node)`} stroke={ink.edge} />
      <Grain id={id} cx={200} cy={139} r={16} />
      <Text x={200} y={145} size={16} color={ink.soft} anchor="middle">≠</Text>
      <Pill x={118} y={240} text="Not mixed into the baseline" icon="layers" />
    </Scene>
  );
}

function Stockout() {
  const id = "il-stockout";
  const demand = [0.3, 0.42, 0.58, 0.76, 0.9, 0.82];
  const cap = 0.56;
  return (
    <Scene id={id} label="A promotion that sold out, with the hidden demand above the cap">
      <Card id={id} x={40} y={34} w={320} h={208}>
        <Text x={62} y={64} size={13}>{products[3]}</Text>
        <Label x={62} y={80}>SALES · DEMAND</Label>
        {demand.map((d, i) => {
          const x = 72 + i * 46, base = 220, h = 120;
          const sold = Math.min(d, cap);
          return (
            <g key={d}>
              {d > cap && <rect x={x} y={base - d * h} width={28} height={(d - cap) * h} rx={4} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeDasharray="3 3" />}
              <rect x={x} y={base - sold * h} width={28} height={sold * h} rx={4} fill="#ffffff" fillOpacity={0.18} stroke={ink.edgeSoft} />
            </g>
          );
        })}
        <path d={`M62 ${220 - cap * 120}H338`} stroke={ink.warn} strokeOpacity={0.7} />
        <Label x={62} y={220 - cap * 120 - 6}>SOLD OUT</Label>
      </Card>
      <Pill x={130} y={256} text="Demand, not just sales" icon="bars" />
    </Scene>
  );
}

const illustrations = {
  depth: Depth,
  shift: Shift,
  margin: MarginTrio,
  volume: Volume,
  shortlist: Shortlist,
  lands: Lands,
  measure: Measure,
  predict: Predict,
  levers: Levers,
  protect: Protect,
  grow: Grow,
  clear: Clear,
  retail: Retail,
  answers: Answers,
  inside: Inside,
  checkable: Checkable,
  dial: Dial,
  drift: Drift,
  markdown: Markdown,
  stockout: Stockout,
} as const;

export type IllustrationName = keyof typeof illustrations;

export function Illustration({ name }: { name: IllustrationName }) {
  const Art = illustrations[name];
  return <Art />;
}
