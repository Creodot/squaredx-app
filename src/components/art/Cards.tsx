import Link from "next/link";
import type { ReactNode } from "react";
import { DitherArt, type ArtName } from "./DitherArt";

export function BracketCard({
  index,
  art,
  title,
  children,
}: {
  index: string;
  art: ArtName;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="group relative flex aspect-[4/5] flex-col border border-line p-5 transition-colors hover:border-line-strong sm:aspect-square sm:p-6">
      <Corners />
      <span className="num font-mono text-xs text-faint">{index}</span>
      <div className="flex flex-1 items-center justify-center py-4">
        <DitherArt name={art} className="h-auto w-[72%] max-w-[280px] opacity-90 transition-opacity group-hover:opacity-100" />
      </div>
      <h3 className="balance text-lg leading-snug text-fg">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}

export function ArtTile({
  art,
  title,
  href,
  children,
}: {
  art: ArtName;
  title: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex aspect-square items-center justify-center rounded-xl bg-panel-2">
        <DitherArt name={art} className="h-auto w-[58%] max-w-[260px]" />
      </div>
      <h3 className="mt-6 text-xl text-fg">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{children}</p>
      <Link href={href} className="group mt-4 inline-flex items-center gap-1.5 text-[15px] text-fg">
        Learn more
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </div>
  );
}

export function CarouselCard({
  art,
  title,
  text,
  href,
}: {
  art: ArtName;
  title: string;
  text: string;
  href: string;
}) {
  return (
    <li className="w-[min(82vw,440px)] shrink-0 snap-start border-r border-line first:border-l">
      <Link href={href} className="group flex h-full min-h-[480px] flex-col p-7 transition-colors hover:bg-panel sm:p-9">
        <h3 className="balance min-h-[2.5em] text-[1.45rem] leading-[1.25] tracking-[-0.015em] text-fg sm:text-[1.6rem]">{title}</h3>
        <p className="balance mt-3 min-h-[2.8em] text-[1.2rem] leading-[1.4] text-muted">{text}</p>
        <div className="flex flex-1 items-center justify-center pt-10 pb-4">
          <DitherArt name={art} className="h-auto w-[62%] max-w-[240px] opacity-90 transition-opacity group-hover:opacity-100" />
        </div>
      </Link>
    </li>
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
