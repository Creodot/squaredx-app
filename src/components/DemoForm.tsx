"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { BookButton } from "./ui";
import { site } from "@/lib/site";

type Step =
  | {
      id: string;
      kind: "text" | "email";
      title: string;
      hint?: string;
      placeholder: string;
      autoComplete: string;
    }
  | {
      id: string;
      kind: "choice";
      title: string;
      hint?: string;
      options: readonly string[];
      multi?: boolean;
    };

const steps: readonly Step[] = [
  {
    id: "name",
    kind: "text",
    title: "First, what's your name?",
    placeholder: "Type your answer here…",
    autoComplete: "name",
  },
  {
    id: "email",
    kind: "email",
    title: "Nice to meet you, {name}. What's your work email?",
    hint: "We'll send the calendar invite here.",
    placeholder: "name@company.com",
    autoComplete: "email",
  },
  {
    id: "company",
    kind: "text",
    title: "Which company are you with?",
    placeholder: "Type your answer here…",
    autoComplete: "organization",
  },
  {
    id: "role",
    kind: "choice",
    title: "What's your role?",
    options: [
      "Commercial or trading",
      "Pricing or revenue",
      "Finance",
      "Marketing",
      "Data or analytics",
      "Something else",
    ],
  },
  {
    id: "range",
    kind: "choice",
    title: "What does {company} sell?",
    options: [
      "Beauty",
      "Fashion",
      "Home",
      "Grocery",
      "Electronics",
      "Something else",
    ],
  },
  {
    id: "goal",
    kind: "choice",
    title: "What should we look at first?",
    hint: "Choose as many as you like.",
    options: ["Find the margin", "Decide in days", "Hold it every season"],
    multi: true,
  },
];

const letters = "ABCDEFGHIJ";
const blank: Record<string, string[]> = Object.fromEntries(
  steps.map((s) => [s.id, []]),
);

function bookingUrl(name: string, email: string) {
  const [given, ...rest] = name.split(/\s+/);
  const url = new URL(site.bookingUrl);
  url.searchParams.set("firstName", given);
  url.searchParams.set("lastName", rest.join(" "));
  url.searchParams.set("email", email);
  return url.toString();
}

function within(target: EventTarget | null, selector: string) {
  return target instanceof Element && Boolean(target.closest(selector));
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const css = `
@keyframes q-up { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
@keyframes q-down { from { opacity: 0; transform: translateY(-40px); } to { opacity: 1; transform: none; } }
@keyframes q-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
.q-up { animation: q-up 0.5s cubic-bezier(.16,1,.3,1) both; }
.q-down { animation: q-down 0.5s cubic-bezier(.16,1,.3,1) both; }
.q-blink { animation: q-blink 0.24s ease 2; }
@media (prefers-reduced-motion: reduce) { .q-up, .q-down, .q-blink { animation: none; } }
`;

function validate(step: Step, value: readonly string[]) {
  const text = value.join("").trim();
  if (step.kind === "choice")
    return value.length ? null : "Please make a selection";
  if (!text) return "Please fill this in";
  if (step.kind === "email" && !emailPattern.test(text))
    return "Hmm… that email doesn't look right";
  return null;
}

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-4 ${up ? "rotate-180" : ""}`}
    >
      <path
        d="M3.5 6 8 10.5 12.5 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function Tick() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4">
      <path
        d="M3 8.5 6.5 12 13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function DemoForm() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<"up" | "down">("up");
  const [values, setValues] = useState(blank);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  const done = index === steps.length;
  const step = steps[Math.min(index, steps.length - 1)];
  const value = values[step.id];
  const text = (id: string) => values[id].join("").trim();
  const described =
    [step.hint && `${step.id}-hint`, error && `${step.id}-error`]
      .filter(Boolean)
      .join(" ") || undefined;
  const first = text("name").split(/\s+/)[0];
  const fill = (s: string) =>
    s
      .replace("{name}", first)
      .replace("{company}", text("company") || "your company");

  const go = (to: number) => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
    setFlash(null);
    setDir(to > index ? "up" : "down");
    setError(null);
    setIndex(to);
  };

  const next = () => {
    if (done) return;
    const problem = validate(step, value);
    if (problem) return setError(problem);
    go(index + 1);
  };

  const pick = (option: string) => {
    if (step.kind !== "choice") return;
    setError(null);
    if (step.multi) {
      setValues((v) => ({
        ...v,
        [step.id]: value.includes(option)
          ? value.filter((o) => o !== option)
          : [...value, option],
      }));
      return;
    }
    if (timer.current) return;
    setValues((v) => ({ ...v, [step.id]: [option] }));
    setFlash(option);
    const target = index + 1;
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      setFlash(null);
      setDir("up");
      setIndex(target);
    }, 480);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    (
      input.current ??
      heading.current?.querySelector<HTMLElement>(
        "[role=radio], [role=checkbox], a",
      )
    )?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || within(e.target, "input, textarea")) return;
      if (e.key === "Enter") {
        if (within(e.target, "a, button:not([role=radio], [role=checkbox])")) return;
        e.preventDefault();
        next();
        return;
      }
      if (step.kind !== "choice" || done) return;
      const option = step.options[letters.indexOf(e.key.toUpperCase())];
      if (e.key.length === 1 && option) pick(option);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg text-fg">
      <style>{css}</style>
      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={index}
        className="fixed inset-x-0 top-0 h-1 bg-white/[0.06]"
      >
        <div
          className="h-full bg-fg transition-[width] duration-500 ease-out"
          style={{ width: `${(index / steps.length) * 100}%` }}
        />
      </div>

      <header className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Squared X, home" className="text-fg">
          <Logo className="h-[20px] w-auto" />
        </Link>
        <Link
          href="/"
          aria-label="Close"
          className="flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </Link>
      </header>

      <main className="flex flex-1 items-center px-6 pb-24 sm:px-8">
        <h1 className="sr-only">Book a demo</h1>
        <div
          key={index}
          ref={heading}
          className={`mx-auto w-full max-w-[680px] ${dir === "up" ? "q-up" : "q-down"}`}
        >
          {done ? (
            <div>
              <h2 className="balance text-[1.75rem] leading-[1.25] tracking-[-0.02em] sm:text-[2.25rem]">
                Thanks, {first}. Now pick a time.
              </h2>
              <p className="mt-4 text-lg text-muted sm:text-xl">
                Twenty minutes, and we will show you how we work it out on a
                range like yours.
              </p>
              <BookButton
                href={bookingUrl(text("name"), text("email"))}
                newTab
                className="mt-9"
              >
                Pick a time
              </BookButton>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <div className="flex gap-3 sm:gap-4">
                <span className="mt-[0.45rem] flex shrink-0 self-start items-center gap-1 text-sm text-muted tabular-nums sm:mt-[0.6rem]">
                  {index + 1}
                  <svg aria-hidden viewBox="0 0 16 16" className="size-3">
                    <path
                      d="M2 8h11M9 4l4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <label
                    id={`${step.id}-q`}
                    htmlFor={step.kind === "choice" ? undefined : step.id}
                    className="balance block text-[1.5rem] leading-[1.3] tracking-[-0.015em] sm:text-[1.875rem]"
                  >
                    {fill(step.title)}
                    <span className="text-muted">*</span>
                  </label>
                  {step.hint && (
                    <p
                      id={`${step.id}-hint`}
                      className="mt-2 text-base text-muted sm:text-lg"
                    >
                      {step.hint}
                    </p>
                  )}

                  {step.kind === "choice" ? (
                    <div
                      role={step.multi ? "group" : "radiogroup"}
                      aria-labelledby={`${step.id}-q`}
                      aria-describedby={described}
                      aria-required={step.multi ? undefined : true}
                      className="mt-8 flex max-w-[440px] flex-col gap-2"
                    >
                      {step.options.map((option, i) => {
                        const on = value.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            role={step.multi ? "checkbox" : "radio"}
                            aria-checked={on}
                            onClick={() => pick(option)}
                            className={`flex min-h-11 items-center gap-3 rounded-lg border px-2 py-1.5 text-left text-[17px] transition-colors ${
                              on
                                ? "border-fg/80 bg-white/[0.09]"
                                : "border-line-strong bg-white/[0.025] hover:bg-white/[0.06]"
                            } ${flash === option ? "q-blink" : ""}`}
                          >
                            <span
                              className={`flex size-6 shrink-0 items-center justify-center rounded border text-xs font-medium ${
                                on
                                  ? "border-fg bg-fg text-bg"
                                  : "border-line-strong text-muted"
                              }`}
                            >
                              {letters[i]}
                            </span>
                            <span className="flex-1">{option}</span>
                            {on && <Tick />}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      ref={input}
                      id={step.id}
                      name={step.id}
                      type={step.kind}
                      inputMode={step.kind === "email" ? "email" : "text"}
                      autoComplete={step.autoComplete}
                      placeholder={step.placeholder}
                      value={value.join("")}
                      aria-invalid={Boolean(error)}
                      aria-required
                      aria-describedby={described}
                      onChange={(e) => {
                        setError(null);
                        setValues((v) => ({
                          ...v,
                          [step.id]: [e.target.value],
                        }));
                      }}
                      className="mt-8 w-full border-b border-line-strong bg-transparent pb-2 text-[1.5rem] text-fg transition-colors placeholder:text-faint focus:border-fg focus:shadow-[0_1px_0_0_var(--color-fg)] outline-none! sm:text-[1.75rem]"
                    />
                  )}

                  <div className="mt-7 flex min-h-10 items-center gap-3">
                    {error ? (
                      <p
                        id={`${step.id}-error`}
                        role="alert"
                        className="flex items-center gap-2 rounded-md bg-warn/10 px-2.5 py-1.5 text-sm text-warn"
                      >
                        <span className="flex size-4 items-center justify-center rounded-full bg-warn text-[10px] font-bold text-bg">
                          !
                        </span>
                        {error}
                      </p>
                    ) : (
                      (step.kind !== "choice" || step.multi) && (
                        <>
                          <button
                            type="submit"
                            className="flex h-10 items-center gap-1.5 rounded-md bg-fg px-4 text-[15px] font-medium text-bg transition-colors hover:bg-white"
                          >
                            {index === steps.length - 1 ? "Continue" : "OK"}
                            <Tick />
                          </button>
                          <span className="hidden text-xs text-muted sm:inline">
                            press{" "}
                            <strong className="font-medium text-fg">
                              Enter ↵
                            </strong>
                          </span>
                        </>
                      )
                    )}
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>

      <nav
        aria-label="Questions"
        className="fixed right-5 bottom-5 flex overflow-hidden rounded-md bg-fg text-bg sm:right-8 sm:bottom-8"
      >
        <button
          type="button"
          aria-label="Previous question"
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className="flex size-9 items-center justify-center border-r border-bg/15 transition-colors hover:bg-white disabled:opacity-40"
        >
          <Arrow up />
        </button>
        <button
          type="button"
          aria-label="Next question"
          disabled={done}
          onClick={next}
          className="flex size-9 items-center justify-center transition-colors hover:bg-white disabled:opacity-40"
        >
          <Arrow />
        </button>
      </nav>
    </div>
  );
}
