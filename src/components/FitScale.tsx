"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const margin = 1.08;

export function FitScale({
  width,
  height,
  shown,
  tilt = true,
  children,
}: {
  width: number;
  height: number;
  shown: number;
  tilt?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / (width * margin));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className="relative [perspective:1600px]" style={{ aspectRatio: `${width * margin} / ${height * shown}` }}>
      <div
        className="absolute top-0 left-1/2 origin-top [transform-style:preserve-3d]"
        style={{ width, transform: `translateX(-50%) rotateX(${tilt ? 14 : 0}deg) scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
