"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/Reveal";
import { ScopeToggle } from "@/components/ScopeToggle";
import { destinations, img, packagesFor, type Scope } from "@/lib/data";

const featured: Record<Scope, string[]> = {
  local: ["hunza", "swat", "peshawar", "quetta"],
  international: ["saudi-arabia", "turkey", "uae", "maldives", "malaysia"],
};

const intro: Record<Scope, string> = {
  local:
    "The Pakistan we film every week: Karakoram forts, Gandhara ruins, Peshawar's food streets and the highlands of Balochistan.",
  international: "From the holy cities to the Indian Ocean: the places our travellers come home from a little changed.",
};

export function Destinations() {
  const [scope, setScope] = useState<Scope>("local");
  const tiles = featured[scope].map((slug) => destinations.find((d) => d.slug === slug)!);

  return (
    <section id="destinations" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">Where will your next chapter begin?</h2>
          <p className="mt-3 max-w-[58ch] text-lg text-ink-soft">{intro[scope]}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <ScopeToggle id="home-destinations" value={scope} onChange={setScope} />
          <Link
            href={`/packages?scope=${scope}`}
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-gold"
          >
            Discover all
            <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>

      <div key={scope} className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:h-[600px] lg:grid-cols-4 lg:grid-rows-2">
        {tiles.map((d, i) => {
          const count = packagesFor(d.slug).length;
          const big = i === 0;
          return (
            <Reveal key={d.slug} delay={i * 0.06} className={big ? "col-span-2 lg:row-span-2" : "col-span-1"}>
              <Link
                href={`/packages?destination=${d.slug}`}
                className={`group relative block h-full overflow-hidden rounded-3xl bg-navy ${
                  big ? "aspect-[4/3] lg:aspect-auto" : "aspect-[3/4] sm:aspect-square lg:aspect-auto"
                }`}
              >
                <Image
                  src={`${d.image}&w=${big ? 1400 : 800}`}
                  alt={`${d.name}, ${d.region}`}
                  fill
                  sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1130]/85 via-[#0b1130]/10 to-transparent" />
                <span className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-gold group-hover:text-on-gold">
                  <ArrowUpRight size={18} weight="bold" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className={`font-semibold tracking-tight text-white ${big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>
                    {d.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    {scope === "local" ? `${d.region} · ` : ""}
                    {count} {count === 1 ? "journey" : "journeys"}
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}

        {scope === "local" && (
          <Reveal delay={0.24} className="col-span-1">
            <Link
              href="/contact"
              className="group relative block aspect-[3/4] h-full overflow-hidden rounded-3xl bg-navy sm:aspect-square lg:aspect-auto"
            >
              <Image
                src={`${img.quettaFlock}&w=800`}
                alt="A shepherd's flock crossing dry hills near Quetta"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1130] via-[#0b1130]/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">Travel like a nomad</h3>
                <p className="mt-1 text-sm text-white/80">Name a valley. We will build the route.</p>
              </div>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
