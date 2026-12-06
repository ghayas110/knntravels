"use client";

import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { scopes, type Scope } from "@/lib/data";

// Local (Pakistan) / International switch. Local is the default everywhere it is used.
export function ScopeToggle({
  value,
  onChange,
  id,
  className = "",
}: {
  value: Scope;
  onChange: (s: Scope) => void;
  id: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <LayoutGroup id={id}>
      <div role="tablist" aria-label="Local or international" className={`inline-flex rounded-full bg-surface-2 p-1.5 ${className}`}>
        {scopes.map((s) => {
          const active = value === s.key;
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(s.key)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                active ? "text-white" : "text-ink-soft hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="scope-pill"
                  className="absolute inset-0 rounded-full bg-navy"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{s.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
