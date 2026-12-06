import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { destinations, packagesFor } from "@/lib/data";

const featured = ["saudi-arabia", "turkey", "uae", "maldives", "malaysia"];

export function Destinations() {
  const tiles = featured.map((slug) => destinations.find((d) => d.slug === slug)!);

  return (
    <section id="destinations" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">Where will your next chapter begin?</h2>
          <p className="mt-3 max-w-[55ch] text-lg text-ink-soft">
            From the holy cities to the Indian Ocean: the places our travellers come home from a little changed.
          </p>
        </div>
        <Link
          href="/packages"
          className="group inline-flex items-center gap-2 self-start text-[15px] font-semibold text-ink hover:text-gold sm:self-auto"
        >
          Discover all
          <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:h-[600px] lg:grid-cols-4 lg:grid-rows-2">
        {tiles.map((d, i) => {
          const count = packagesFor(d.slug).length;
          const big = i === 0;
          return (
            <Reveal
              key={d.slug}
              delay={i * 0.06}
              className={big ? "col-span-2 lg:row-span-2" : "col-span-1"}
            >
              <Link
                href={`/packages?destination=${d.slug}`}
                className={`group relative block h-full overflow-hidden rounded-3xl bg-navy ${
                  big ? "aspect-[4/3] lg:aspect-auto" : "aspect-[3/4] sm:aspect-square lg:aspect-auto"
                }`}
              >
                <Image
                  src={`${d.image}&w=${big ? 1400 : 800}`}
                  alt={d.name}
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
                    {count} {count === 1 ? "package" : "packages"}
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
