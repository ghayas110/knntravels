"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Compass } from "@phosphor-icons/react";
import { PackageCard } from "@/components/PackageCard";
import { ScopeToggle } from "@/components/ScopeToggle";
import { destinations, packages, scopeOf, scopeOfDestination, type Scope } from "@/lib/data";

const types = [
  { key: "", label: "All trips" },
  { key: "umrah", label: "Umrah" },
  { key: "holiday", label: "Holidays" },
];

export function PackageExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const destination = params.get("destination") ?? "";
  const rawType = params.get("type") ?? "";
  // Local (Pakistan) is the default. A chosen destination or an Umrah filter implies its own scope.
  const scope: Scope = destination
    ? scopeOfDestination(destination)
    : params.get("scope") === "international" || rawType === "umrah"
      ? "international"
      : "local";
  const type = scope === "international" ? rawType : "";

  const list = packages.filter(
    (p) =>
      scopeOf(p) === scope && (!type || p.category === type) && (!destination || p.destination === destination),
  );

  function setScope(next: Scope) {
    router.replace(next === "local" ? pathname : `${pathname}?scope=${next}`, { scroll: false });
  }

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    // Keep the International view when a destination filter is cleared.
    if (scope === "international") next.set("scope", "international");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <ScopeToggle id="explorer-scope" value={scope} onChange={setScope} />
          {scope === "international" && (
            <div role="tablist" aria-label="Trip type" className="inline-flex self-start rounded-full bg-surface-2 p-1.5">
              {types.map((t) => {
                const active = type === t.key;
                return (
                  <button
                    key={t.key || "all"}
                    role="tab"
                    aria-selected={active}
                    onClick={() => update("type", t.key)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      active ? "bg-navy text-white" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <label className="flex items-center gap-3">
          <span className="text-sm font-medium text-ink">Destination</span>
          <select
            value={destination}
            onChange={(e) => update("destination", e.target.value)}
            className="h-11 appearance-none rounded-full border border-line bg-surface px-5 pr-10 text-sm text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
          >
            <option value="">{scope === "local" ? "All of Pakistan" : "All destinations"}</option>
            {destinations
              .filter((d) => d.scope === scope)
              .map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-line bg-surface px-6 py-20 text-center">
          <Compass size={48} weight="duotone" className="text-gold" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">No ready-made trip here yet</h2>
          <p className="mt-2 max-w-md text-ink-soft">
            We still plan custom trips for this choice. Clear the filters or send us your dates for a tailored quote.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => router.replace(pathname, { scroll: false })}
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-ink"
            >
              Clear filters
            </button>
            <Link href="/contact" className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-deep">
              Get a quote
            </Link>
          </div>
        </div>
      ) : (
        <motion.ul layout={!reduce} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <PackageCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </>
  );
}
