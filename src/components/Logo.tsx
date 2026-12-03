import { logoPaths } from "@/lib/logo-svg";

type Props = { className?: string; title?: string };

export function Logo({ className, title = "Squared X" }: Props) {
  return (
    <svg
      viewBox="0 0 422 90"
      fill="currentColor"
      className={className}
      role="img"
      aria-label={title}
    >
      {logoPaths.map(({ d, evenOdd }) => {
        const rule = evenOdd ? "evenodd" : undefined;
        return <path key={d} d={d} fillRule={rule} clipRule={rule} />;
      })}
    </svg>
  );
}
