import type { ReactNode } from "react";

type Texture = "a" | "b" | "c" | "d";

/** Full-bleed generated flow-field texture, layered behind its positioned parent. */
export function FlowTexture({ texture, className }: { texture: Texture; className: string }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 -z-10 bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(/art/flow-${texture}.svg)` }}
    />
  );
}

/** Textured panel that product views float on, after polar.sh's stages. */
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

/** Dark app window chrome used inside stages. */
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
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur ${className}`}>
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

/** The square "X" from the Squared X logo. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="357 20.75 64.2 48.5" aria-hidden className={className} fill="currentColor">
      <path
        fillRule="evenodd"
        d="M373.206 20.75H357.039V36.9167H373.206V20.75ZM388.9 36.9167H373.206V53.0833H405.067V36.9167H388.9ZM357.039 53.0833H373.206V69.25H357.039V53.0833ZM405.067 20.75H421.234V36.9167H405.067V20.75ZM421.234 53.0833H405.067V69.25H421.234V53.0833Z"
      />
    </svg>
  );
}
