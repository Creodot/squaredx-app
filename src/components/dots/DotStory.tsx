"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DotScene, type DotStyle } from "./DotScene";

const chapters = [
  { index: "00", title: "Squared X", body: "One cloud of dots. It takes the shape of whatever question you are asking." },
  { index: "01", title: "Find the margin.", body: "Every product, mechanic and depth is a point on the surface. The peak is the one that makes money." },
  { index: "02", title: "Decide in days.", body: "The answer lands as a price on a tag, not a report." },
  { index: "03", title: "Hold it every season.", body: "The calendar turns, the measurement keeps running." },
];

export function DotStory() {
  const section = useRef<HTMLElement>(null);
  const [progress] = useState(() => ({ value: 0 }));
  const [style, setStyle] = useState<DotStyle>("glow");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(progress, {
        value: 3,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 1.2 },
      });
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 70%", end: "top 40%", scrub: true },
          },
        );
      });
    }, section);
    return () => ctx.revert();
  }, [progress]);

  return (
    <section ref={section} className="relative">
      <div className="sticky top-0 h-svh overflow-hidden">
        <DotScene progress={progress} style={style} className="absolute inset-0" />
        <div className="absolute right-4 bottom-6 z-10 flex gap-1 rounded-full border border-line bg-bg/80 p-1 text-xs backdrop-blur sm:right-8">
          {(["glow", "pixel"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              aria-pressed={style === s}
              className={`rounded-full px-3 py-1.5 capitalize ${style === s ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="relative -mt-[100svh]">
        {chapters.map((c) => (
          <div key={c.index} className="flex h-svh items-end px-6 pb-24 sm:items-center sm:px-12 sm:pb-0">
            <div data-chapter className="max-w-[26rem]">
              <p className="num text-[15px] text-faint">{c.index}</p>
              <h2 className="mt-3 text-[2.25rem] leading-[1.05] tracking-[-0.03em] text-fg sm:text-[3rem]">{c.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
