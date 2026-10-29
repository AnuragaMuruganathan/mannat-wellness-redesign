"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Send } from "lucide-react";
import { bookingOptions, type BookingOption } from "@/lib/content";
import { bookingMessage, whatsappUrl, type BookingFields } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { PROGRAM_EVENT } from "./PackageButton";

type Errors = Partial<Record<keyof BookingFields, string>>;

const inputCls =
  "h-11 tall:h-12 w-full rounded-[var(--radius-blob)] border border-line bg-cream px-3.5 text-base text-ink outline-none transition-colors placeholder:text-ink/40 hover:border-leaf-600/40 focus:border-leaf-600 focus:bg-white focus:ring-4 focus:ring-leaf-600/15 focus-visible:outline-none aria-[invalid=true]:border-red-500";

function validate(f: BookingFields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email.";
  if (f.phone.replace(/\D/g, "").length < 6) e.phone = "Enter a phone number.";
  if (!f.arrival) e.arrival = "Choose your arrival date.";
  return e;
}

export function BookingForm({ defaultProgram }: { defaultProgram?: BookingOption }) {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);
  // set after mount so server and client markup match
  const [today, setToday] = useState<string>();
  const programRef = useRef<HTMLSelectElement>(null);

  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  useEffect(() => {
    const onPick = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if (programRef.current) programRef.current.value = value;
    };
    window.addEventListener(PROGRAM_EVENT, onPick);
    return () => window.removeEventListener(PROGRAM_EVENT, onPick);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as unknown as BookingFields;
    const errs = validate(data);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappUrl(bookingMessage(data));
    setSent(url);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
  }

  const field = (name: keyof BookingFields, label: string, input: React.ReactNode, className?: string) => (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={`${uid}-${name}`} className="text-sm font-medium text-ink/80">
        {label}
      </label>
      {input}
      {errors[name] && (
        <p id={`${uid}-${name}-err`} className="text-[0.8125rem] text-red-700">
          {errors[name]}
        </p>
      )}
    </div>
  );

  const a11y = (name: keyof BookingFields) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col gap-tight">
      <div className="grid gap-tight sm:grid-cols-6">
        {field("name", "Name", <input {...a11y("name")} autoComplete="name" className={inputCls} />, "sm:col-span-3")}
        {field("email", "Email", <input {...a11y("email")} type="email" autoComplete="email" inputMode="email" spellCheck={false} className={inputCls} />, "sm:col-span-3")}
        {field("phone", "Phone", <input {...a11y("phone")} type="tel" autoComplete="tel" inputMode="tel" className={inputCls} />, "sm:col-span-2")}
        {field("arrival", "Arrival date", <input {...a11y("arrival")} type="date" min={today} className={inputCls} />, "sm:col-span-2")}
        {field(
          "program",
          "Program",
          <select ref={programRef} {...a11y("program")} defaultValue={defaultProgram ?? bookingOptions[0]} className={cn(inputCls, "cursor-pointer")}>
            {bookingOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
          "sm:col-span-2",
        )}
      </div>
      {field(
        "message",
        "Message (optional)",
        <textarea {...a11y("message")} rows={2} className={cn(inputCls, "h-auto max-h-48 min-h-[4.25rem] flex-1 resize-none py-2.5")} />,
        "min-h-[6rem] flex-1 max-h-[13.5rem]",
      )}
      <div className="flex flex-col gap-tight sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted" aria-live="polite">
          {sent ? (
            <>
              WhatsApp opened.{" "}
              <a href={sent} target="_blank" rel="noopener noreferrer" className="text-leaf-600 underline underline-offset-2">
                Open again
              </a>
            </>
          ) : (
            "Sends your details to us on WhatsApp."
          )}
        </p>
        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-tight rounded-full bg-leaf-600 px-7 font-display text-sm tracking-wide text-white shadow-soft transition-[background-color,transform] duration-200 hover:bg-leaf-800 active:scale-[0.97]"
        >
          Book
          <Send aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
