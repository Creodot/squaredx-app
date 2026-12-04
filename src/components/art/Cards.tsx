import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DitherArt, type ArtName } from "./DitherArt";

export function BracketCard({
  index,
  art,
  title,
  href,
  children,
}: {
  index: string;
  art: ArtName;
  title: ReactNode;
  href?: string;
  children: ReactNode;
}) {
  return (
    <div className="group relative flex h-full flex-col border border-line p-5 transition-colors hover:border-line-strong sm:p-6">
      <Corners />
      <span className="num font-mono text-xs text-faint">{index}</span>
      <div className="flex min-h-[240px] flex-1 items-center justify-center py-4">
        <DitherArt name={art} className="h-auto w-[72%] max-w-[280px] opacity-90 transition-opacity group-hover:opacity-100" />
      </div>
      <h3 className="balance text-lg leading-snug text-fg">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{children}</p>
      {href && <LearnMore href={href} className="mt-auto pt-4" />}
    </div>
  );
}

export function ArtTile({
  art,
  title,
  href,
  children,
}: {
  art: "measure" | "predict" | "choose";
  title: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-panel-2">
        <Image
          src={`/art/tiles/${art}.svg`}
          alt=""
          width={360}
          height={360}
          unoptimized
          className="absolute inset-x-5 bottom-5 h-auto w-[calc(100%-2.5rem)]"
        />
      </div>
      <h3 className="mt-6 text-xl text-fg">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{children}</p>
      <LearnMore href={href} className="group mt-4" />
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
      <Link href={href} className="group relative flex h-[520px] flex-col overflow-hidden p-7 transition-colors hover:bg-panel sm:p-9">
        <h3 className="balance min-h-[2.5em] text-[1.45rem] leading-[1.25] tracking-[-0.015em] text-fg sm:text-[1.6rem]">{title}</h3>
        <p className="balance mt-3 min-h-[2.8em] text-[1.2rem] leading-[1.4] text-muted">{text}</p>
        <Image
          src={`/art/leaks/${art}.svg`}
          alt=""
          width={432}
          height={336}
          unoptimized
          className="absolute inset-x-5 bottom-5 h-auto w-[calc(100%-2.5rem)] opacity-90 transition-opacity group-hover:opacity-100"
        />
      </Link>
    </li>
  );
}

function LearnMore({ href, className }: { href: string; className: string }) {
  return (
    <Link href={href} className={`${className} inline-flex items-center gap-1.5 text-[15px] text-fg`}>
      Learn more
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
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
