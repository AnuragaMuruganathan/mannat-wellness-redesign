"use client";

import { ArrowUpRight } from "lucide-react";
import type { BookingOption } from "@/lib/content";

export const PROGRAM_EVENT = "mw:program";

/** Jumps to the booking form and pre-selects the given program. */
export function PackageButton({ option, children }: { option: BookingOption; children: React.ReactNode }) {
  return (
    <a
      href="#book"
      onClick={() => window.dispatchEvent(new CustomEvent(PROGRAM_EVENT, { detail: option }))}
      className="group inline-flex h-11 items-center justify-center gap-tight rounded-full bg-leaf-600 px-5 font-display text-sm tracking-wide text-white shadow-soft transition-[background-color,transform] duration-200 hover:bg-leaf-800 active:scale-[0.97]"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
