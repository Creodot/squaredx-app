import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function BookButton({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const pad = size === "sm" ? "h-9 px-4 text-sm" : "h-12 px-6 text-[15px]";
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener"
      className={`group inline-flex items-center gap-2 rounded-full bg-fg font-medium text-bg transition-colors hover:bg-white ${pad} ${className}`}
    >
      Book a call
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-3.5 transition-transform group-hover:translate-x-0.5"
      >
        <path
          d="M5.5 3.5 10 8l-4.5 4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </a>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[15px] text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
    >
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

/** Primary call to action with the secondary link to the method page beside it. */
export function CtaRow({ className }: { className: string }) {
  return (
    <div className={`flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7 ${className}`}>
      <BookButton />
      <TextLink href="/how-we-measure-it">How we measure it</TextLink>
    </div>
  );
}

/** Polar-style section: number + label on the left, headline and body on the right. */
export function Section({
  id,
  index,
  label,
  title,
  children,
  aside,
}: {
  id?: string;
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="border-t border-line">
      <Container className="grid gap-8 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <p className="flex gap-4 text-[15px] text-muted md:col-span-4">
          <span className="num text-faint">{index}</span>
          <span>{label}</span>
        </p>
        <div className="md:col-span-8">
          <h2
            id={id ? `${id}-title` : undefined}
            className="balance text-[2rem] leading-[1.1] font-normal tracking-[-0.02em] text-fg sm:text-[2.75rem]"
          >
            {title}
          </h2>
          {children}
        </div>
        {aside ? <div className="md:col-span-12">{aside}</div> : null}
      </Container>
    </section>
  );
}

/** Placeholder for figures that are not signed off. Renders the bracket visibly. */
export function Tbc({ children }: { children: ReactNode }) {
  return (
    <span className="tbc" title="Unconfirmed figure. Do not ship until signed off.">
      [{children}]
    </span>
  );
}
