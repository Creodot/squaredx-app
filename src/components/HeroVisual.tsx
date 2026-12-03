import { FlowTexture, Mark } from "./art/Stage";

// Hero product imagery. Every figure is illustrative.

const shortlist = [
  ["Hydrating serum 30ml", "% off", "30%"],
  ["SPF 50 face fluid", "% off", "40%"],
  ["Night repair cream", "% off", "30%"],
  ["Lip oil, core shades", "3 for 2", "33%"],
  ["Body lotion 400ml", "% off", "30%"],
];

export function HeroApp() {
  return (
    <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_30%_20%,#26262b_0%,#121214_55%,#0b0b0c_100%)] [perspective:1400px]">
      <div className="absolute top-[10%] left-[8%] w-[600px] origin-top-left [transform:rotateX(16deg)_rotateY(-10deg)_rotateZ(4deg)] [transform-style:preserve-3d]">
        <div className="flex overflow-hidden rounded-[18px] border border-white/15 bg-[#0d0d0f] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.95)]">
          <div className="w-[150px] shrink-0 border-r border-white/[0.07] p-4 text-[11px] text-faint">
            <Mark className="mb-6 size-4 text-fg" />
            {["Overview", "Calendar", "Promotions", "Prices", "Stock", "Working"].map((n, i) => (
              <p key={n} className={`rounded-md px-2 py-1.5 ${i === 2 ? "bg-white/[0.06] text-fg" : ""}`}>
                {n}
              </p>
            ))}
          </div>
          <div className="flex-1 p-5">
            <div className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-accent" />
              <p className="text-[12px] leading-relaxed text-fg">
                Spring calendar opens Monday. Of 240 beauty lines, 18 are worth promoting. Margin plan ready.
              </p>
            </div>
            <p className="mt-5 mb-2 text-[11px] text-faint">Spring · Beauty · Margin</p>
            <div className="num divide-y divide-white/[0.06] text-[12px]">
              {shortlist.map(([p, m, d]) => (
                <div key={p} className="flex items-center justify-between py-2">
                  <span className="text-fg">{p}</span>
                  <span className="flex gap-6 text-muted">
                    <span>{m}</span>
                    <span className="w-8 text-right text-fg">{d}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,#0b0b0c_100%)]" />
    </div>
  );
}

const cards = [
  { label: "Clear stock", figure: "92%", style: "[transform:translate3d(30%,-44%,-120px)_rotateX(52deg)_rotateZ(-28deg)]", tone: "from-[#2b2b30] to-[#111113]" },
  { label: "Revenue", figure: "£2.6M", style: "[transform:translate3d(0%,-6%,-40px)_rotateX(52deg)_rotateZ(-28deg)]", tone: "from-[#323238] to-[#141416]" },
  { label: "Margin", figure: "£840k", style: "[transform:translate3d(-30%,34%,40px)_rotateX(52deg)_rotateZ(-28deg)]", tone: "from-[#3c3c43] to-[#18181b]" },
];

export function HeroCards() {
  return (
    <div className="relative isolate h-full min-h-[340px] overflow-hidden rounded-2xl border border-line bg-[#0f0f11] [perspective:1100px]">
      <FlowTexture
        texture="b"
        className="opacity-50 [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_75%)]"
      />
      <div className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`absolute flex aspect-[1.58] w-[72%] max-w-[300px] flex-col justify-between rounded-[14px] border border-white/15 bg-gradient-to-br p-4 shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9)] ${c.tone} ${c.style}`}
          >
            <div className="flex items-start justify-between">
              <Mark className="size-4 text-fg" />
              <span className="num text-[11px] text-faint">Spring</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-[15px] text-fg/80">{c.label}</span>
              <span className="num text-xl text-fg">{c.figure}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
