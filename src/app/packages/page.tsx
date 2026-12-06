import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageExplorer } from "./PackageExplorer";

export const metadata: Metadata = {
  title: "Pakistan Journeys and International Trips",
  description: "Journeys across Pakistan beyond the tourist trail: Hunza, Swat, Peshawar and Balochistan. Plus Umrah and international holidays.",
};

function GridSkeleton() {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="aspect-[4/3] animate-pulse bg-surface-2" />
          <div className="grid gap-3 p-6">
            <div className="h-3 w-24 animate-pulse rounded-full bg-surface-2" />
            <div className="h-5 w-48 animate-pulse rounded-full bg-surface-2" />
            <div className="h-3 w-full animate-pulse rounded-full bg-surface-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PackagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 md:pt-16 lg:px-8">
      <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">Journeys</h1>
      <p className="mt-4 max-w-[60ch] text-lg text-ink-soft">
        Across Pakistan by default, or switch to International. Indicative prices per person. Every trip can be adjusted for dates, hotels and group size.
      </p>
      <Suspense fallback={<GridSkeleton />}>
        <PackageExplorer />
      </Suspense>
    </div>
  );
}
