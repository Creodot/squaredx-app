import type { ReactNode } from "react";

export type ArtName =
  | "depth"
  | "shift"
  | "margin"
  | "volume"
  | "measure"
  | "predict"
  | "choose"
  | "approve"
  | "baseline"
  | "lands"
  | "dial"
  | "drift"
  | "markdown"
  | "stockout";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" } as const;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const ART: Record<ArtName, ReactNode> = {
  // Would 40% have sold the same as 50%? Two equal stacks.
  depth: (
    <g {...S}>
      {range(9).map((i) => (
        <line key={`a${i}`} x1={70} x2={110} y1={150 - i * 9} y2={150 - i * 9} />
      ))}
      {range(9).map((i) => (
        <line key={`b${i}`} x1={130} x2={170} y1={150 - i * 9} y2={150 - i * 9} />
      ))}
      <line x1={60} x2={180} y1={62} y2={62} strokeDasharray="2 5" opacity={0.6} />
      <text x={90} y={172} fontSize={11} fill="currentColor" stroke="none" textAnchor="middle" opacity={0.6}>40%</text>
      <text x={150} y={172} fontSize={11} fill="currentColor" stroke="none" textAnchor="middle" opacity={0.6}>50%</text>
    </g>
  ),
  // Lift or move? A spike borrowed from the weeks after.
  shift: (
    <g {...S}>
      <path d="M30 110 H80 V60 H110 V140 H140 V120 H210" className="art-draw" />
      <line x1={30} x2={210} y1={110} y2={110} strokeDasharray="2 5" opacity={0.5} />
      <circle cx={95} cy={60} r={3} fill="currentColor" />
    </g>
  ),
  // What did it do to margin? Grid with cells given away.
  margin: (
    <g {...S}>
      {range(4).map((r) =>
        range(5).map((c) => {
          const lost = r * 5 + c >= 14;
          return (
            <rect
              key={`${r}-${c}`}
              x={58 + c * 26}
              y={52 + r * 26}
              width={18}
              height={18}
              fill={lost ? "none" : "currentColor"}
              opacity={lost ? 0.45 : 0.9}
              strokeWidth={1.2}
            />
          );
        }),
      )}
    </g>
  ),
  // Where is pricing holding back volume? Fan of demand into one price point.
  volume: (
    <g {...S}>
      {range(11).map((i) => {
        const y = 40 + i * 12;
        return <path key={i} d={`M30 ${y} C90 ${y} 110 100 150 100`} opacity={0.35 + (i % 3) * 0.25} />;
      })}
      <circle cx={150} cy={100} r={5} />
      <line x1={155} x2={205} y1={100} y2={100} />
      <circle cx={208} cy={100} r={2.5} fill="currentColor" />
    </g>
  ),
  // It measures: every promotion collapses into one reading.
  measure: (
    <g {...S} className="art-spin">
      {range(16).map((i) => {
        const a = (i / 16) * Math.PI * 2;
        const r1 = 26 + (i % 2) * 10;
        const r2 = 70 - (i % 3) * 8;
        return (
          <line
            key={i}
            x1={120 + Math.cos(a) * r1}
            y1={100 + Math.sin(a) * r1}
            x2={120 + Math.cos(a) * r2}
            y2={100 + Math.sin(a) * r2}
            opacity={i % 4 === 0 ? 1 : 0.6}
          />
        );
      })}
    </g>
  ),
  // It predicts: one point, branching outcomes.
  predict: (
    <g {...S}>
      <circle cx={50} cy={100} r={4} fill="currentColor" />
      {[-60, -30, 0, 30, 60].map((dy, i) => (
        <g key={dy} opacity={i === 1 ? 1 : 0.45}>
          <path d={`M54 100 C110 100 120 ${100 + dy} 180 ${100 + dy}`} />
          <circle cx={184} cy={100 + dy} r={3.5} fill={i === 1 ? "currentColor" : "none"} />
        </g>
      ))}
    </g>
  ),
  // It chooses: a tree with one winning branch.
  choose: (
    <g {...S}>
      <rect x={111} y={36} width={18} height={18} />
      <path d="M120 54 V70 M75 70 H165 M75 70 V84 M165 70 V84" />
      <rect x={66} y={84} width={18} height={18} />
      <rect x={156} y={84} width={18} height={18} fill="currentColor" />
      <path d="M75 102 V116 M50 116 H100 M50 116 V128 M75 116 V128 M100 116 V128" opacity={0.5} />
      <path d="M165 102 V116 M140 116 H190 M140 116 V128 M165 116 V128 M190 116 V128" />
      {[50, 75, 100].map((x) => (
        <rect key={x} x={x - 6} y={128} width={12} height={12} opacity={0.5} />
      ))}
      {[140, 165, 190].map((x) => (
        <rect key={x} x={x - 6} y={128} width={12} height={12} fill={x === 165 ? "currentColor" : "none"} />
      ))}
    </g>
  ),
  approve: (
    <g {...S}>
      <rect x={80} y={40} width={80} height={110} rx={4} />
      {range(5).map((i) => (
        <line key={i} x1={94} x2={i === 4 ? 124 : 146} y1={62 + i * 14} y2={62 + i * 14} opacity={0.55} />
      ))}
      <circle cx={150} cy={138} r={18} fill="#0b0b0c" />
      <path d="M141 138 L148 145 L160 131" strokeWidth={1.8} />
    </g>
  ),
  baseline: (
    <g {...S}>
      <path d="M25 120 C60 116 80 124 110 118 S170 114 215 118" strokeDasharray="2 5" opacity={0.6} />
      <path d="M25 118 C55 112 70 70 95 66 S125 112 150 106 S190 96 215 100" className="art-draw" />
      <path d="M95 66 V118" opacity={0.4} />
      <circle cx={95} cy={66} r={3} fill="currentColor" />
    </g>
  ),
  lands: (
    <g {...S}>
      {range(4).map((i) => (
        <rect key={`t${i}`} x={64 + i * 30} y={64} width={20} height={20} opacity={0.55} />
      ))}
      {range(4).map((i) => (
        <line key={`l${i}`} x1={74 + i * 30} x2={74 + i * 30} y1={84} y2={110} opacity={0.4} />
      ))}
      {range(4).map((i) => (
        <rect key={`b${i}`} x={64 + i * 30} y={110} width={20} height={20} fill={i === 3 ? "currentColor" : "none"} />
      ))}
    </g>
  ),
  dial: (
    <g {...S}>
      <path d="M60 130 A60 60 0 0 1 180 130" />
      {range(11).map((i) => {
        const a = Math.PI + (i / 10) * Math.PI;
        return (
          <line
            key={i}
            x1={120 + Math.cos(a) * 52}
            y1={130 + Math.sin(a) * 52}
            x2={120 + Math.cos(a) * 60}
            y2={130 + Math.sin(a) * 60}
            opacity={0.6}
          />
        );
      })}
      <line x1={120} y1={130} x2={150} y2={84} strokeWidth={1.8} />
      <circle cx={120} cy={130} r={4} fill="currentColor" />
    </g>
  ),
  drift: (
    <g {...S}>
      <path d="M30 70 H210" strokeDasharray="2 5" opacity={0.5} />
      <path d="M30 120 C70 118 80 100 120 98 S180 86 210 84" />
      <text x={30} y={62} fontSize={10} fill="currentColor" stroke="none" opacity={0.6}>list</text>
      <text x={30} y={138} fontSize={10} fill="currentColor" stroke="none" opacity={0.6}>expected</text>
    </g>
  ),
  markdown: (
    <g {...S}>
      <path d="M30 70 H90 V110 H120 V70 H210" />
      <path d="M140 70 V90 H170 V120 H210" opacity={0.45} strokeDasharray="3 4" />
      <circle cx={105} cy={110} r={3} fill="currentColor" />
    </g>
  ),
  stockout: (
    <g {...S}>
      <path d="M30 130 C70 128 90 60 120 60 S170 128 210 130" strokeDasharray="2 5" opacity={0.5} />
      <path d="M30 130 C60 129 78 96 96 84 H144 C162 96 180 129 210 130" />
      <line x1={90} x2={150} y1={84} y2={84} strokeWidth={2} />
    </g>
  ),
};

export function LineArt({ name, className = "" }: { name: ArtName; className?: string }) {
  return (
    <svg viewBox="0 0 240 200" aria-hidden className={`text-fg ${className}`}>
      {ART[name]}
    </svg>
  );
}
