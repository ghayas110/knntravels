import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { img, site, stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="text-sm font-medium tracking-[0.2em] text-gold uppercase">Since {site.since}</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Built to make visas boring, in a good way.
          </h2>
          <div className="mt-6 grid max-w-[60ch] gap-4 text-lg leading-relaxed text-ink-soft">
            <p>
              We opened in Karachi when travel paperwork was confusing and files went missing. The idea was simple: a
              travel agency should take the anxiety out of a trip, not add to it.
            </p>
            <p>
              Today we run centres in Karachi, Lahore and Islamabad and handle thousands of itineraries, applications and
              corporate accounts every month, from a complex UK medical visa to a large family Umrah.
            </p>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-5xl font-semibold tracking-tight text-navy dark:text-gold-soft">
                    {s.value}
                  </span>
                  <span className="mt-2 block font-medium text-ink">{s.label}</span>
                  <span className="block text-sm text-ink-soft">{s.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:mt-10">
            <Image
              src={`${img.team}&w=1100`}
              alt="Shaheen Holidays consultants at work"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-3xl border border-line bg-surface p-4 pr-6 shadow-[0_24px_50px_-24px_rgba(20,27,61,0.4)] sm:left-10">
            <span className="relative block size-14 overflow-hidden rounded-full ring-1 ring-gold/40">
              <Image src="/logo.jpg" alt="" fill sizes="56px" className="scale-[1.08] object-cover" />
            </span>
            <div>
              <p className="font-semibold text-ink">Licensed travel agency</p>
              <p className="text-sm text-ink-soft">Licence No: {site.licence}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
