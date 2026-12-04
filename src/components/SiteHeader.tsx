import Link from "next/link";
import { Logo } from "./Logo";
import { BookButton, Container } from "./ui";
import { headerNav } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Squared X, home" className="shrink-0 text-fg">
          <Logo className="h-[22px] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted">
            {headerNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BookButton size="sm" />
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-line-strong text-fg [&::-webkit-details-marker]:hidden"
            >
              <svg aria-hidden viewBox="0 0 16 16" className="size-4">
                <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" className="group-open:hidden" />
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-3 w-60 rounded-2xl border border-line bg-panel p-2 shadow-2xl">
              <ul className="text-[15px]">
                {headerNav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="block rounded-xl px-4 py-3 text-fg hover:bg-panel-2">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
