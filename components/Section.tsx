import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** "full" fills one screen below the nav; "half" shares the screen with a sibling. */
  size?: "full" | "half";
  label?: string;
};

/**
 * On desktop screens tall enough (see the `fit` variant) a section is locked to
 * exactly one (or half a) viewport below the fixed nav, so nothing hides under it.
 * Smaller screens fall back to natural height.
 */
export function Section({ id, children, className, size = "full", label }: Props) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn(
        "relative flex flex-col",
        size === "full" ? "fit:h-screen-fit" : "fit:h-screen-half",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col px-tight">
        {children}
      </div>
    </section>
  );
}
