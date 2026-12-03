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

/** Large section index and label, e.g. "01 The four questions". */
export function IndexLabel({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex gap-3 text-[1.5rem] leading-none tracking-[-0.01em] sm:text-[1.75rem]">
      <span className="num text-faint">{index}</span>
      <span className="text-fg">{label}</span>
    </p>
  );
}

/** Polar-style section: large index + label, a headline, body copy, then full-width visuals. */
export function Section({
  id,
  index,
  label,
  title,
  children,
  visual,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <Container className="py-24 sm:py-32">
        <IndexLabel index={index} label={label} />
        <div className="mt-14 max-w-[46rem] sm:mt-20">
          <h2
            id={`${id}-title`}
            className="balance text-[1.75rem] leading-[1.15] font-normal tracking-[-0.02em] text-fg sm:text-[2.25rem]"
          >
            {title}
          </h2>
          {children}
        </div>
        {visual ? <div className="mt-14 sm:mt-20">{visual}</div> : null}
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
