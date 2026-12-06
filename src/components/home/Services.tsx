import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { FlagMarquee } from "@/components/FlagMarquee";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { img, services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-deep p-8 sm:p-10">
          <Image
            src={`${img.london}&w=1100`}
            alt="Tower Bridge and the Thames in London"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="-z-10 object-cover opacity-70"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1130] via-[#0b1130]/60 to-transparent" />
          <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Visas for 195 countries</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
            Every journey starts with a door opening. A visa specialist reviews your case and calls you back within 24 hours.
          </p>
          <Link
            href="/visa"
            className="group mt-8 inline-flex items-center gap-2 self-start rounded-full bg-gold px-7 py-3.5 text-[15px] font-semibold whitespace-nowrap text-on-gold transition hover:bg-gold-soft active:scale-[0.98]"
          >
            Visa services
            <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div>
          <Reveal>
            <h3 className="text-2xl font-semibold tracking-tight text-ink">Everything around the journey, handled</h3>
            <p className="mt-2 max-w-[55ch] text-ink-soft">
              So you can be present for the moments, not buried in paperwork. Add any of these to your trip or visa file.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.key} className="border-t border-line py-6">
                <Reveal delay={(i % 2) * 0.06} className="flex gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold/12 text-gold">
                    <ServiceIcon name={s.key} />
                  </span>
                  <div>
                    <h4 className="font-semibold text-ink">{s.title}</h4>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14">
        <FlagMarquee />
      </div>
    </section>
  );
}
