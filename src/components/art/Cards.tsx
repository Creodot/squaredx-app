import type { ReactNode } from "react";
import { LineArt, type ArtName } from "./LineArt";

/** Polar-style outlined card with corner brackets, index, line art and a title at the bottom. */
export function BracketCard({
  index,
  art,
  title,
  children,
  large = false,
}: {
  index: string;
  art: ArtName;
  title: ReactNode;
  children?: ReactNode;
  large?: boolean;
}) {
  return (
    <div className="group relative flex aspect-[4/5] flex-col border border-line p-5 transition-colors hover:border-line-strong sm:aspect-square sm:p-6">
      <Corners />
      <span className="num font-mono text-xs text-faint">{index}</span>
      <div className="flex flex-1 items-center justify-center py-4">
        <LineArt name={art} className="w-[62%] max-w-[260px] opacity-90 transition-opacity group-hover:opacity-100" />
      </div>
      <h3 className={`balance text-fg ${large ? "text-[1.35rem] leading-[1.2] tracking-[-0.015em] sm:text-[1.6rem]" : "text-lg leading-snug"}`}>
        {title}
      </h3>
      {children ? <p className="mt-2 text-[15px] leading-relaxed text-muted">{children}</p> : null}
    </div>
  );
}

/** Polar-style filled tile: line art inside a dark panel, title and text beneath. */
export function ArtTile({ art, title, children }: { art: ArtName; title: string; children: ReactNode }) {
  return (
    <div>
      <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-panel-2">
        <LineArt name={art} className="w-[55%] max-w-[240px]" />
      </div>
      <h3 className="mt-5 text-lg text-fg">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}

function Corners() {
  const c = "pointer-events-none absolute size-2.5 border-fg/70";
  return (
    <>
      <span aria-hidden className={`${c} -top-px -left-px border-t border-l`} />
      <span aria-hidden className={`${c} -top-px -right-px border-t border-r`} />
      <span aria-hidden className={`${c} -bottom-px -left-px border-b border-l`} />
      <span aria-hidden className={`${c} -right-px -bottom-px border-r border-b`} />
    </>
  );
}
