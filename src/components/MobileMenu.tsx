"use client";

import Link from "next/link";
import { useRef } from "react";
import { headerNav } from "@/lib/site";

export function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  return (
    <details
      ref={menu}
      className="group relative md:hidden"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <summary
        aria-label="Menu"
        className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-line-strong text-fg [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="size-4">
          <path
            d="M2 5h12M2 11h12"
            stroke="currentColor"
            strokeWidth="1.5"
            className="group-open:hidden"
          />
          <path
            d="M3.5 3.5l9 9M12.5 3.5l-9 9"
            stroke="currentColor"
            strokeWidth="1.5"
            className="hidden group-open:block"
          />
        </svg>
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute right-0 mt-3 w-60 rounded-2xl border border-line bg-panel p-2 shadow-2xl"
      >
        <ul className="text-[15px]">
          {headerNav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={close}
                className="block rounded-xl px-4 py-3 text-fg hover:bg-panel-2"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
