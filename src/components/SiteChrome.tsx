import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="relative z-10 flex flex-1 flex-col rounded-b-[28px] border-b border-line bg-bg shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
