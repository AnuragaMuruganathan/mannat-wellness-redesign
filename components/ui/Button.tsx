import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Digits } from "./Digits";

type Variant = "primary" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-leaf-600 text-white hover:bg-leaf-800 shadow-soft",
  outline: "border border-leaf-600/40 text-leaf-800 hover:border-leaf-600 hover:bg-mint-50",
  light: "bg-white text-leaf-800 hover:bg-mint-50 shadow-soft",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
};

export function Button({ href, children, variant = "primary", className, arrow = true }: Props) {
  const external = /^https?:/.test(href);
  const cls = cn(
    "group inline-flex h-11 shrink-0 items-center justify-center gap-tight rounded-full px-5 font-display text-sm tracking-wide whitespace-nowrap",
    "transition-[background-color,border-color,transform] duration-200 ease-out-soft active:scale-[0.97]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {typeof children === "string" ? <Digits>{children}</Digits> : children}
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
