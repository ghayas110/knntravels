"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { List, Phone, X } from "@phosphor-icons/react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/lib/data";

const nav = [
  { href: "/#package", label: "Packages" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/packages?type=umrah", label: "Umrah" },
  { href: "/visa", label: "Visas" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();

  // Only flips a boolean when crossing the threshold, so it does not re-render on every frame.
  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 24;
    if (next !== scrolled) setScrolled(next);
  });

  return (
    <header className="sticky top-0 z-40">
      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled
            ? "bg-bg/85 shadow-[0_8px_30px_-12px_rgba(20,27,61,0.18)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Logo size={46} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-4 py-2 text-[15px] font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white transition hover:bg-navy-deep active:scale-[0.98] sm:inline-flex"
            >
              <Phone size={18} weight="bold" />
              {site.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink lg:hidden"
            >
              {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 top-[76px] z-50 rounded-3xl border border-line bg-surface p-3 shadow-[0_24px_60px_-20px_rgba(20,27,61,0.35)] lg:hidden"
          >
            <ul className="grid">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-surface-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={site.phoneHref}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white"
            >
              <Phone size={18} weight="bold" />
              {site.phoneDisplay}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
