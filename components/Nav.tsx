"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { contact, navLinks } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "./ui/Icons";
import { Digits } from "./ui/Digits";

type NavLink = (typeof navLinks)[number];

const sectionIds = navLinks.flatMap((l) => ("id" in l ? [l.id] : []));

function resolveHref(link: NavLink, isHome: boolean) {
  if ("href" in link) return link.href;
  return isHome ? `#${link.id}` : `/#${link.id}`;
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const visible = useRef(new Map<string, boolean>());
  // While a nav click is smooth-scrolling, hold the underline on the target
  // instead of letting it step through every section it passes.
  const locked = useRef(false);

  const syncActive = useCallback(() => {
    setActive(sectionIds.find((id) => visible.current.get(id)) ?? null);
  }, []);

  // Track which home section sits right under the nav.
  useEffect(() => {
    if (!isHome) {
      setActive(null);
      return;
    }
    const els = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 76;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.current.set(e.target.id, e.isIntersecting));
        if (!locked.current) syncActive();
      },
      { rootMargin: `-${navH + 1}px 0px -55% 0px`, threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome, syncActive]);

  const holdActive = (link: NavLink) => {
    if (!isHome || !("id" in link)) return;
    locked.current = true;
    setActive(link.id);
    let timer = 0;
    const release = () => {
      window.removeEventListener("scrollend", release);
      window.clearTimeout(timer);
      locked.current = false;
      syncActive();
    };
    window.addEventListener("scrollend", release);
    // Fallback for browsers without scrollend, or a click that doesn't scroll.
    timer = window.setTimeout(release, 1600);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => close(), [pathname, close]);

  // Mobile sheet: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const first = sheetRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const items = [
        toggleRef.current,
        ...Array.from(sheetRef.current.querySelectorAll<HTMLElement>("a,button")),
      ].filter((el): el is HTMLElement => !!el);
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next]?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (link: NavLink) => ("href" in link ? pathname === link.href : active === link.id);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-leaf-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] bg-cream transition-shadow duration-300",
          scrolled && "shadow-[0_8px_24px_-18px_rgb(30_42_30/0.35)]",
        )}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-tight px-tight">
          <Link href="/" aria-label="Mannat Wellness home" className="flex shrink-0 items-center" onClick={close}>
            <Image
              src="/images/brand/logo-horizontal.webp"
              alt="Mannat Wellness"
              width={256}
              height={105}
              priority
              className="h-10 w-auto lg:h-[3.1rem]"
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const on = isActive(link);
                return (
                  <li key={link.label}>
                    <Link
                      href={resolveHref(link, isHome)}
                      onClick={() => holdActive(link)}
                      aria-current={on ? (("href" in link) ? "page" : "location") : undefined}
                      className={cn(
                        "relative flex h-11 items-center px-3 font-display text-sm tracking-wide transition-colors duration-200",
                        on ? "text-leaf-600" : "text-ink/80 hover:text-leaf-600",
                      )}
                    >
                      <Digits>{link.label}</Digits>
                      {on && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-chakra"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-tight">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden size-11 items-center justify-center rounded-full text-leaf-600 transition-colors hover:bg-mint-50 sm:flex"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <Link
              href={isHome ? "#contact" : "#book"}
              className="hidden h-11 items-center rounded-full bg-leaf-600 px-5 font-display text-sm tracking-wide text-white shadow-soft transition-colors duration-200 hover:bg-leaf-800 sm:inline-flex"
            >
              Book Now
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-mint-50 xl:hidden"
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-chakra opacity-50" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 flex flex-col overflow-y-auto overscroll-contain bg-cream p-tight xl:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.3 }}
                    className="border-b border-line"
                  >
                    <Link
                      href={resolveHref(link, isHome)}
                      onClick={() => {
                        holdActive(link);
                        close();
                      }}
                      className={cn(
                        "flex h-14 items-center font-display text-xl",
                        isActive(link) ? "text-leaf-600" : "text-ink",
                      )}
                    >
                      <Digits>{link.label}</Digits>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto flex flex-col gap-tight pt-tight">
              <Link
                href={isHome ? "#contact" : "#book"}
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full bg-leaf-600 font-display text-sm text-white"
              >
                Book Now
              </Link>
              <div className="flex items-center justify-center gap-tight">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex size-11 items-center justify-center rounded-full bg-white text-leaf-600 shadow-soft">
                  <WhatsAppIcon className="size-5" />
                </a>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-11 items-center justify-center rounded-full bg-white text-leaf-600 shadow-soft">
                  <InstagramIcon className="size-5" />
                </a>
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex size-11 items-center justify-center rounded-full bg-white text-leaf-600 shadow-soft">
                  <FacebookIcon className="size-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
