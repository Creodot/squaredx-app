import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="sticky bottom-0 z-0 bg-[#080809]">
      <Container className="grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <Link href="/" aria-label="Squared X, home" className="inline-block text-fg">
            <Logo className="h-5 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Find the margin. Decide in days. Hold it every season.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-3 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-fg">Home</Link>
            </li>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <ul className="space-y-3 text-sm text-muted">
            <li>
              <a href={site.bookingUrl} target="_blank" rel="noopener" className="hover:text-fg">
                Book a demo
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener" className="hover:text-fg">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container aria-hidden className="pb-10">
        <Logo className="h-auto w-full text-white/[0.06]" />
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-faint sm:flex-row sm:justify-between">
        <p>© 2026 Squared X</p>
        <p>Figures in product views are illustrative, not client data.</p>
      </Container>
    </footer>
  );
}
