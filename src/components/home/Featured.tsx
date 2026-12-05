import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarBlank, Check } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { formatPKR, img, packages } from "@/lib/data";

export function Featured() {
  const p = packages.find((x) => x.slug === "turkey-istanbul-cappadocia")!;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal className="relative pb-16 sm:pb-24">
          <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-3xl sm:aspect-[5/6]">
            <Image
              src={`${img.blueMosque}&w=1100`}
              alt="Blue Mosque in Istanbul"
              fill
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 aspect-square w-[52%] overflow-hidden rounded-3xl border-[6px] border-bg shadow-[0_30px_60px_-30px_rgba(20,27,61,0.5)]">
            <Image
              src={`${img.cappadocia}&w=800`}
              alt="Hot air balloons over Cappadocia"
              fill
              sizes="(min-width: 1024px) 26vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-[15px] font-medium text-gold">{p.region}</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink md:text-5xl">Your next holiday</h2>
          <p className="mt-2 text-2xl font-medium tracking-tight text-ink-soft">{p.title}</p>
          <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-ink-soft">{p.summary}</p>

          <ul className="mt-8 grid gap-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-[15px] text-ink">
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check size={14} weight="bold" />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6">
            <div>
              <p className="flex items-center gap-2 text-sm text-ink-soft">
                <CalendarBlank size={16} />
                {p.days} days, {p.nights} nights
              </p>
              <p className="mt-1 flex items-baseline gap-3">
                <span className="text-3xl font-semibold tracking-tight text-ink">{formatPKR(p.price)}</span>
                {p.wasPrice && <span className="text-lg text-ink-soft line-through">{formatPKR(p.wasPrice)}</span>}
              </p>
              <p className="text-sm text-ink-soft">per person</p>
            </div>
            <Link
              href={`/packages/${p.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-[15px] font-semibold whitespace-nowrap text-white transition hover:bg-navy-deep active:scale-[0.98]"
            >
              View trip
              <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
