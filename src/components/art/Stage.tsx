import { logoMark } from "@/lib/logo-svg";
import type { ReactNode } from "react";

type Texture = "a" | "b" | "c" | "d";

function FlowTexture({ texture, className }: { texture: Texture; className: string }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 -z-10 bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(/art/flow-${texture}.svg)` }}
    />
  );
}

export function Stage({
  texture,
  children,
  className = "",
  innerClassName = "",
}: {
  texture: Texture;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`relative isolate overflow-hidden rounded-2xl border border-line bg-panel ${className}`}>
      <FlowTexture texture={texture} className="opacity-90" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,11,12,0.75)_100%)]"
      />
      <div className={`relative px-4 py-10 sm:px-10 sm:py-16 lg:px-16 lg:py-20 ${innerClassName}`}>{children}</div>
    </div>
  );
}

export function AppWindow({
  title,
  meta,
  children,
  className = "",
}: {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#141414]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 text-xs">
        <span className="flex items-center gap-2 text-fg">
          <Mark className="size-3.5" />
          {title}
        </span>
        {meta ? <span className="text-faint">{meta}</span> : null}
      </div>
      {children}
    </div>
  );
}

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="357 20.75 64.2 48.5" aria-hidden className={className} fill="currentColor">
      <path fillRule="evenodd" d={logoMark} />
    </svg>
  );
}
