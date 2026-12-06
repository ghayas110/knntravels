import Image from "next/image";
import Link from "next/link";
import Form from "next/form";
import { ArrowRight, MagnifyingGlass, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { destinations, img, knnPhotos } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

const selectCls =
  "h-12 w-full appearance-none rounded-2xl border border-line bg-surface-2 px-4 text-[15px] text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export function Hero() {
  return (
    <section className="px-3 pt-2 sm:px-4">
      <div className="relative mx-auto flex min-h-[calc(100dvh-88px)] max-w-[1400px] flex-col overflow-hidden rounded-[2rem] bg-navy-deep md:max-h-[820px]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={`${img.hunza}&w=1800`}
            alt="A turquoise river winding through the mountains of Hunza Valley, northern Pakistan"
            fill
            preload
            sizes="100vw"
            className="animate-hero-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1130]/90 via-[#0b1130]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b1130]/80 to-transparent" />
        </div>

        <div className="relative flex flex-1 flex-col justify-center px-6 pt-16 pb-10 sm:px-10 md:pt-20 lg:px-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1 pr-4 pl-1 backdrop-blur-md">
                <span className="relative block size-8 overflow-hidden rounded-full ring-1 ring-gold-soft/60">
                  <Image src={knnPhotos.portrait} alt="" fill sizes="96px" className="origin-[50%_43%] scale-[2.4] object-cover" />
                </span>
                <span className="text-sm font-medium text-white">with Khudai Noor Nasar</span>
              </span>
              <span lang="ps" dir="rtl" className="text-xl font-semibold text-gold-soft [text-shadow:0_1px_12px_rgba(5,10,30,0.8)]">
                ښه راغلاست
              </span>
              <span className="text-sm font-medium tracking-[0.2em] text-white/60 uppercase">A century on the road</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-3xl pb-1 text-5xl leading-[1.02] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Go beyond the tourist trail.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Hidden places, ancient history, local cultures, food and extraordinary human stories, from a journalist
              who spent 20 years on the world&rsquo;s hardest roads. Plus Umrah, holidays and visas, handled with heart.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/#package"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[15px] font-semibold whitespace-nowrap text-on-gold transition hover:bg-gold-soft active:scale-[0.98]"
              >
                Find your journey
                <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={waLink("Assalam o Alaikum, I would like to plan a trip with KNN Travels.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-[15px] font-semibold whitespace-nowrap text-white backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98]"
              >
                <WhatsappLogo size={20} weight="fill" />
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.35} y={40} className="relative px-4 pb-4 sm:px-6 sm:pb-6 lg:px-10 lg:pb-10">
          <Form
            action="/packages"
            className="grid gap-3 rounded-3xl border border-white/10 bg-surface p-4 shadow-[0_30px_70px_-30px_rgba(5,10,30,0.6)] sm:p-5 md:grid-cols-[1fr_1fr_auto] md:items-end"
          >
            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">Where to?</span>
              <select name="destination" defaultValue="" className={selectCls}>
                <option value="">Anywhere</option>
                <optgroup label="Pakistan">
                  {destinations
                    .filter((d) => d.scope === "local")
                    .map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="International">
                  {destinations
                    .filter((d) => d.scope === "international")
                    .map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name}
                      </option>
                    ))}
                </optgroup>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">Travel</span>
              <select name="scope" defaultValue="local" className={selectCls}>
                <option value="local">Local · Pakistan</option>
                <option value="international">International</option>
              </select>
            </label>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy px-8 text-[15px] font-semibold whitespace-nowrap text-white transition hover:bg-navy-deep active:scale-[0.98]"
            >
              <MagnifyingGlass size={18} weight="bold" />
              Find trips
            </button>
          </Form>
        </Reveal>
      </div>
    </section>
  );
}
