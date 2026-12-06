"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { PackageCard } from "@/components/PackageCard";
import { ScopeToggle } from "@/components/ScopeToggle";
import { packages, scopeOf, type Scope } from "@/lib/data";

export function PackagesSection() {
  const [scope, setScope] = useState<Scope>("local");
  const reduce = useReducedMotion();
  const list = packages.filter((p) => scopeOf(p) === scope).slice(0, 6);

  return (
    <section id="package" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-[0.2em] text-gold uppercase">Our journeys</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Journeys waiting to be lived
          </h2>

          <ScopeToggle id="home-packages" value={scope} onChange={setScope} className="self-start md:self-auto" />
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
            href={`/packages?scope=${scope}`}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:border-ink active:scale-[0.98]"
          >
            {scope === "local" ? "All Pakistan journeys" : "All international trips"}
            <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
