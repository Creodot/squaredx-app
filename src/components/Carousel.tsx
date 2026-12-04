"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "./ui";

export function Carousel({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = (dir: number) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (el && card) el.scrollBy({ left: dir * card.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <section aria-labelledby="carousel-title" className="border-t border-line pt-24 sm:pt-32">
      <Container className="flex items-end justify-between gap-6">
        <h2 id="carousel-title" className="balance text-[1.75rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem]">
          <span className="block text-fg">{title}</span>
          <span className="block text-muted">{subtitle}</span>
        </h2>
        <div className="hidden shrink-0 gap-2 sm:flex">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir < 0 ? "Previous" : "Next"}
              onClick={() => step(dir)}
              className="flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-panel-2 hover:text-fg"
            >
              <svg aria-hidden viewBox="0 0 16 16" className={`size-4 ${dir < 0 ? "rotate-180" : ""}`}>
                <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          ))}
        </div>
      </Container>
      <ul
        ref={track}
        data-paused={visible ? undefined : ""}
        className="mt-14 flex snap-x snap-mandatory overflow-x-auto border-y border-line px-5 [scrollbar-width:none] sm:mt-20 sm:px-[max(2rem,calc((100vw-1200px)/2+2rem))] sm:scroll-px-[max(2rem,calc((100vw-1200px)/2+2rem))]"
      >
        {children}
      </ul>
    </section>
  );
}
