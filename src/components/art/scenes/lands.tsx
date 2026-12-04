import { Card, Dashed, Glow, Label, Mark, Node, Rule, Scene, Text, font, ink } from "../Glass";

const motion = `
  .il-lands-run { animation: 12s cubic-bezier(.65,0,.35,1) infinite both; }
  .il-lands-spring { --il-lands-dx: 22px; }
  .il-lands-summer { --il-lands-dx: 122px; }
  .il-lands-summer .il-lands-run { animation-delay: -6s; }
  .il-lands-shade { opacity: 0; }
  .il-lands-summer .il-lands-deck { transform: translateY(-13px) scale(0.95); }
  .il-lands-summer .il-lands-shade { opacity: 0.55; }
  .il-lands-box { transform-box: fill-box; transform-origin: center; }
  .il-lands-deck, .il-lands-float { transform-origin: 200px 172px; }
  .il-lands-halo { animation: il-lands-halo 4s cubic-bezier(.65,0,.35,1) infinite both; }
  .il-lands-flow, .il-lands-march { animation: il-lands-flow 0.9s linear infinite; }
  .il-lands-bob { animation-name: il-lands-bob; }
  .il-lands-lead { animation-name: il-lands-lead; }
  .il-lands-base { animation-name: il-lands-base; }
  .il-lands-deck { animation-name: il-lands-deck; }
  .il-lands-shade { animation-name: il-lands-shade; }
  .il-lands-float { animation-name: il-lands-float; }
  .il-lands-chip { animation-name: il-lands-chip; }
  .il-lands-flash { animation-name: il-lands-flash; }
  .il-lands-travel { animation-name: il-lands-travel; }
  .il-lands-dot { animation-name: il-lands-dot; }
  .il-lands-toast { animation-name: il-lands-toast; }
  .il-lands-copy-a { animation-name: il-lands-copy-a; }
  .il-lands-copy-b { animation-name: il-lands-copy-b; }
  .il-lands-target { animation-name: il-lands-target; }
  .il-lands-week { animation-name: il-lands-week; }
  .il-lands-nudge { animation-name: il-lands-nudge; }
  .il-lands-cursor { animation-name: il-lands-cursor; }
  .il-lands-press { animation-name: il-lands-press; transform-box: fill-box; transform-origin: 0 0; }
  .il-lands-ring { animation-name: il-lands-ring; }
  @keyframes il-lands-halo {
    0%, 100% { transform: scale(1); opacity: 0; }
    50% { transform: scale(1.14); opacity: 1; }
  }
  @keyframes il-lands-flow {
    to { stroke-dashoffset: -7; }
  }
  @keyframes il-lands-bob {
    0%, 33.333%, 66.667%, 100% { transform: translateY(0); }
    16.667%, 50%, 83.333% { transform: translateY(-2.5px); }
  }
  @keyframes il-lands-lead {
    0%, 11%, 61.5%, 100% { opacity: 1; }
    11.5%, 61% { opacity: 0; }
  }
  @keyframes il-lands-base {
    0%, 11%, 64%, 100% { opacity: 0; }
    11.5%, 63.5% { opacity: 1; }
  }
  @keyframes il-lands-deck {
    0%, 62%, 87%, 95%, 100% { transform: translate(0, 0) rotate(0) scale(1); opacity: 1; }
    4% { transform: translate(0, 0) rotate(0) scale(1); opacity: 1; animation-timing-function: cubic-bezier(.5,0,.75,0); }
    9% { transform: translate(390px, 12px) rotate(6deg) scale(1); opacity: 1; }
    10.5%, 12% { transform: translate(390px, 12px) rotate(6deg) scale(1); opacity: 0; }
    12.1% { transform: translate(0, 0) rotate(0) scale(0.95); opacity: 0; }
    12.6% { transform: translate(0, 0) rotate(0) scale(0.95); opacity: 1; animation-timing-function: cubic-bezier(.16,1,.3,1); }
    20%, 57% { transform: translate(0, -13px) rotate(0) scale(0.95); opacity: 1; }
    90% { transform: translate(0, 0) rotate(0) scale(1.015); opacity: 1; }
  }
  @keyframes il-lands-shade {
    0%, 10.5%, 62%, 100% { opacity: 0; }
    12%, 57% { opacity: 0.55; }
  }
  @keyframes il-lands-float {
    0%, 50%, 100% { transform: translateY(0) rotate(0); }
    25% { transform: translateY(-1.5px) rotate(-0.3deg); }
    75% { transform: translateY(-1px) rotate(0.25deg); }
  }
  @keyframes il-lands-chip {
    0%, 12% { transform: translate(0, 0) scale(1); opacity: 1; }
    13%, 66% { transform: translate(var(--il-lands-dx), -66px) scale(1); opacity: 0; animation-timing-function: cubic-bezier(.16,1,.3,1); }
    71%, 77% { transform: translate(var(--il-lands-dx), -72px) scale(1); opacity: 1; }
    79% { transform: translate(var(--il-lands-dx), -72px) scale(1.04); opacity: 1; }
    87% { transform: translate(0, 0) scale(1.04); opacity: 1; animation-timing-function: cubic-bezier(.16,1,.3,1); }
    89% { transform: translate(0, 0) scale(0.99); opacity: 1; }
    91%, 100% { transform: translate(0, 0) scale(1); opacity: 1; }
  }
  @keyframes il-lands-flash {
    0%, 87%, 98%, 100% { opacity: 0; }
    90% { opacity: 1; }
  }
  @keyframes il-lands-travel {
    0%, 61% { transform: translateY(-80px); }
    67%, 100% { transform: translateY(0); }
  }
  @keyframes il-lands-dot {
    0%, 61%, 70%, 100% { opacity: 0; }
    63%, 67% { opacity: 1; }
  }
  @keyframes il-lands-toast {
    0%, 66% { transform: translateY(6px); opacity: 0; animation-timing-function: cubic-bezier(.16,1,.3,1); }
    71%, 94% { transform: translateY(0); opacity: 1; }
    98%, 100% { transform: translateY(-4px); opacity: 0; }
  }
  @keyframes il-lands-copy-a {
    0%, 88%, 100% { opacity: 1; }
    91%, 98% { opacity: 0; }
  }
  @keyframes il-lands-copy-b {
    0%, 88%, 100% { opacity: 0; }
    91%, 98% { opacity: 1; }
  }
  @keyframes il-lands-target {
    0%, 80%, 90%, 100% { opacity: 0; }
    84%, 87% { opacity: 1; }
  }
  @keyframes il-lands-week {
    0%, 81%, 93%, 100% { opacity: 0; }
    85%, 88% { opacity: 1; }
  }
  @keyframes il-lands-nudge {
    0%, 87%, 95%, 100% { transform: translateY(0); }
    90% { transform: translateY(-2px); }
  }
  @keyframes il-lands-cursor {
    0%, 70% { transform: translate(340px, 270px); opacity: 0; animation-timing-function: cubic-bezier(.16,1,.3,1); }
    76%, 79% { transform: translate(256px, 168px); opacity: 1; }
    87%, 89% { transform: translate(calc(256px - var(--il-lands-dx)), 240px); opacity: 1; }
    95%, 100% { transform: translate(calc(300px - var(--il-lands-dx)), 278px); opacity: 0; }
  }
  @keyframes il-lands-press {
    0%, 76%, 88%, 100% { transform: scale(1); }
    78%, 87% { transform: scale(0.86); }
  }
  @keyframes il-lands-ring {
    0%, 76%, 83%, 87%, 94%, 100% { transform: scale(0.3); opacity: 0; }
    77%, 88% { transform: scale(0.3); opacity: 0.8; animation-timing-function: cubic-bezier(.16,1,.3,1); }
    82%, 93% { transform: scale(1.6); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .il-lands-run, .il-lands-halo, .il-lands-flow, .il-lands-march { animation: none; }
  }
`;

const id = "il-lands";
const weeks = ["W1", "W2", "W3", "W4", "W5", "W6"];

const seasons = {
  spring: {
    blocks: [[0, 0, 2], [3, 0, 2], [1, 1, 2], [4, 1, 2], [0, 2, 1], [2, 2, 2], [5, 2, 1]],
    week: 4,
  },
  summer: {
    blocks: [[1, 0, 2], [4, 0, 2], [0, 1, 1], [2, 1, 2], [5, 1, 1], [0, 2, 2], [3, 2, 2]],
    week: 2,
  },
} as const;

type Season = keyof typeof seasons;

function Window({ season }: { season: Season }) {
  const { blocks, week } = seasons[season];
  const name = `${season[0].toUpperCase()}${season.slice(1)}`;
  const chip = { x: 4 + week * 50, y: 226, width: 92, height: 24, rx: 7 } as const;
  return (
    <g className="il-lands-run il-lands-deck">
      <g className="il-lands-run il-lands-float">
        <Card id={id} x={30} y={74} w={340} h={196}>
          <circle cx={48} cy={92} r={3} fill={ink.faint} />
          <circle cx={58} cy={92} r={3} fill={ink.faint} />
          <circle cx={68} cy={92} r={3} fill={ink.faint} />
          <Text x={84} y={95} size={9.5} color={ink.soft}>{name} calendar</Text>
          <Rule x1={30} x2={370} y={106} />
          {weeks.map((w, i) => (
            <Label key={w} x={74 + i * 50} y={124} anchor="middle">{w}</Label>
          ))}
          <g className="il-lands-run il-lands-week" opacity={0}>
            <Text x={24 + week * 50} y={124} size={7.5} color={ink.fg} family={font.mono} anchor="middle">{weeks[week - 1]}</Text>
          </g>
          {blocks.map(([c, r, span]) => (
            <rect key={`${c}-${r}`} className={r === 2 ? "il-lands-run il-lands-nudge" : undefined} x={54 + c * 50} y={136 + r * 30} width={span * 50 - 8} height={20} rx={6} fill="#ffffff" fillOpacity={0.05} stroke={ink.edgeSoft} />
          ))}
          <g className="il-lands-run il-lands-target" opacity={0}>
            <rect className="il-lands-march" x={chip.x - 3} y={223} width={98} height={30} rx={9} fill="#ffffff" fillOpacity={0.06} stroke="#ffffff" strokeOpacity={0.5} strokeDasharray="4 3" />
          </g>
          <g className="il-lands-run il-lands-travel">
            <g className="il-lands-run il-lands-dot" opacity={0}>
              <Glow id={id} cx={262} cy={136} r={3} />
            </g>
          </g>
          <g className="il-lands-run il-lands-toast" opacity={0}>
            <Card id={id} x={214} y={130} w={146} h={58} r={10} hi>
              <Mark x={226} y={139} size={10} />
              <g className="il-lands-run il-lands-copy-a">
                <Text x={242} y={146} size={9} color={ink.soft}>Shortlist ready · {name}</Text>
              </g>
              <g className="il-lands-run il-lands-copy-b" opacity={0}>
                <Text x={242} y={146} size={9} color={ink.soft}>Added to week {week}</Text>
              </g>
              <rect x={226} y={154} width={92} height={24} rx={7} fill="none" stroke={ink.edge} strokeDasharray="3 3" />
            </Card>
          </g>
          <g className="il-lands-run il-lands-chip il-lands-box">
            <rect {...chip} fill="#3a3a40" stroke="rgba(255,255,255,0.35)" />
            <rect {...chip} className="il-lands-run il-lands-flash" fill="none" stroke="#ffffff" strokeOpacity={0.7} opacity={0} />
            <Mark x={chip.x + 10} y={234} size={10} />
            <Text x={chip.x + 26} y={242} size={9}>Shortlist</Text>
          </g>
        </Card>
        <rect className="il-lands-run il-lands-shade" x={30} y={74} width={340} height={196} rx={14} fill="#0b0b0c" />
        <g className="il-lands-run il-lands-cursor" opacity={0}>
          <circle className="il-lands-run il-lands-ring il-lands-box" r={8} fill="none" stroke="#ffffff" strokeOpacity={0.7} opacity={0} />
          <path className="il-lands-run il-lands-press" d="M0 0L0 16L4.2 12.3L7.2 18.4L9.7 17.3L6.9 11.4L12.3 11.4Z" fill="#ffffff" stroke="rgba(0,0,0,0.35)" strokeWidth={0.8} strokeLinejoin="round" filter={`url(#${id}-cursor)`} />
        </g>
      </g>
    </g>
  );
}

export function Lands() {
  return (
    <Scene id={id} label="Planning calendars with the shortlist landing in a week of each season">
      <style>{motion}</style>
      <defs>
        <filter id={`${id}-cursor`} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>
      <g className="il-lands-run il-lands-bob">
        <circle className="il-lands-halo il-lands-box" cx={262} cy={34} r={25} fill="none" stroke="#ffffff" strokeOpacity={0.22} opacity={0} />
        <Node id={id} cx={262} cy={34} r={18} />
      </g>
      <g className="il-lands-flow">
        <Dashed d="M262 56V150" opacity={0.45} />
      </g>
      <g className="il-lands-spring">
        <g className="il-lands-run il-lands-base" opacity={0}>
          <Window season="spring" />
        </g>
      </g>
      <g className="il-lands-summer">
        <Window season="summer" />
      </g>
      <g className="il-lands-spring">
        <g className="il-lands-run il-lands-lead">
          <Window season="spring" />
        </g>
      </g>
    </Scene>
  );
}
