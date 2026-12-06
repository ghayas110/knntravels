"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { PackageCard } from "@/components/PackageCard";
import { packages, type Category } from "@/lib/data";

const tabs: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All trips" },
  { key: "umrah", label: "Umrah" },
  { key: "holiday", label: "Holidays" },
];

export function PackagesSection() {
  const [tab, setTab] = useState<"all" | Category>("all");
  const reduce = useReducedMotion();
  const list = packages.filter((p) => tab === "all" || p.category === tab).slice(0, 6);

  return (
    <section id="package" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-[0.2em] text-gold uppercase">Our journeys</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Journeys waiting to be lived
          </h2>

          <LayoutGroup>
            <div role="tablist" aria-label="Filter packages" className="inline-flex self-start rounded-full bg-surface-2 p-1.5 md:self-auto">
              {tabs.map((t) => {
                const active = tab === t.key;
                return (
                  <button
                    key={t.key}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t.key)}
                    className={`relative rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      active ? "text-white" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pkg-tab"
                        className="absolute inset-0 rounded-full bg-navy"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout={!reduce} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <PackageCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-12 flex justify-center">
          <Link
            href={tab === "all" ? "/packages" : `/packages?type=${tab}`}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:border-ink active:scale-[0.98]"
          >
            View all packages
            <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
