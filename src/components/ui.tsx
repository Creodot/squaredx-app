import Link from "next/link";
import type { ReactNode } from "react";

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
  href = "/book",
  newTab = false,
  children = "Book a demo",
}: {
  className?: string;
  size?: "sm" | "md";
  href?: string;
  newTab?: boolean;
  children?: ReactNode;
}) {
  const pad = size === "sm" ? "h-9 px-4 text-sm" : "h-12 px-6 text-[15px]";
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener" : undefined}
      className={`group inline-flex items-center gap-2 rounded-full bg-fg font-medium text-bg transition-colors hover:bg-white ${pad} ${className}`}
    >
      {children}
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
    </Link>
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

export function CtaRow({ className }: { className: string }) {
  return (
    <div className={`flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7 ${className}`}>
      <BookButton />
      <TextLink href="/how-we-measure-it">How we measure it</TextLink>
    </div>
  );
}

export function IndexLabel({ index, label, heading = false }: { index: string; label: string; heading?: boolean }) {
  const Tag = heading ? "h2" : "p";
  return (
    <Tag className="flex gap-3 text-[1.75rem] leading-none font-normal tracking-[-0.02em] sm:text-[2.25rem]">
      <span className="num text-faint">{index}</span>
      <span className="text-fg">{label}</span>
    </Tag>
  );
}

export function Section({
  id,
  index,
  label,
  title,
  subtitle,
  children,
  visual,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <IndexLabel index={index} label={label} />
          <div>
            <h2
              id={`${id}-title`}
              className="balance text-[1.75rem] leading-[1.2] font-normal tracking-[-0.02em] sm:text-[2.25rem]"
            >
              <span className="block text-fg">{title}</span>
              {subtitle ? <span className="block text-muted">{subtitle}</span> : null}
            </h2>
            {children}
          </div>
        </div>
        {visual ? <div className="mt-16 sm:mt-24">{visual}</div> : null}
      </Container>
    </section>
  );
}

export function Tbc({ children }: { children: ReactNode }) {
  return (
    <span className="tbc" title="Unconfirmed figure. Do not ship until signed off.">
      [{children}]
    </span>
  );
}
