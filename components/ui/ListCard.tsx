import { Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

const icons = { yes: Check, no: Minus, extra: Plus };

type Props = {
  title: string;
  items: string[];
  kind?: keyof typeof icons;
  tone?: "white" | "mint" | "sand";
  className?: string;
  columns?: boolean;
  /** three columns on wide screens */
  wide?: boolean;
};

const tones = { white: "bg-white", mint: "bg-mint-50", sand: "bg-peach-50" };

export function ListCard({ title, items, kind = "yes", tone = "white", className, columns, wide }: Props) {
  const Icon = icons[kind];
  return (
    <div className={cn("flex flex-col gap-tight rounded-[var(--radius-blob)] p-tight shadow-soft", tones[tone], className)}>
      <h3 className="text-[clamp(1.05rem,1.3vw,1.3rem)] text-leaf-800">{title}</h3>
      <ul className={cn("grid gap-x-tight gap-y-1", columns && "sm:grid-cols-2", wide && "xl:grid-cols-3")}>
        {items.map((i) => (
          <li key={i} className="flex items-start gap-tight text-[0.95rem] leading-snug text-ink/80">
            <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", kind === "no" ? "text-ink/40" : "text-leaf-600")} />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
