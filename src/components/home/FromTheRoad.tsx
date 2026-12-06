import Image from "next/image";
import { ArrowUpRight, InstagramLogo, Play, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { img, knnPhotos, site } from "@/lib/data";

// Reel covers from the KNN Travels Instagram. The Pashto titles are already printed on each cover.
const reels = [
  { src: knnPhotos.reelOnTheRoad, caption: "Boarding for the next story", alt: "Khudai Noor Nasar on the airport apron before boarding a flight" },
  { src: knnPhotos.reelSwatOrKohat, caption: "Swat or Kohat?", alt: "Faces from a street conversation in Swat and Kohat" },
];

// Recent YouTube episode topics.
const episodes = [
  "The nomadic origins of Shinwari Tikka",
  "Quetta to Khanozai, a village known for its literacy",
  "Hidden mountain villages and lost valleys",
];

export function FromTheRoad() {
  return (
    <section className="px-3 pt-16 sm:px-4 md:pt-24">
      <div className="relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-navy-deep py-16 md:py-20">
        <Image
          src={`${img.riverValley}&w=1800`}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1130]/70 via-[#0b1130]/85 to-[#0b1130]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p lang="ps" dir="rtl" className="text-left text-2xl font-medium text-gold-soft">
                د سفر کیسې
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-tight text-white md:text-5xl">From the road</h2>
              <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/75">
                Stories told in Pashto with English subtitles: hidden villages, lost valleys, ancient cities and the
                people who keep their traditions alive.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[15px] font-semibold whitespace-nowrap text-on-gold transition hover:bg-gold-soft active:scale-[0.98]"
              >
                <InstagramLogo size={20} weight="bold" />
                @knntravels
              </a>
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[15px] font-semibold whitespace-nowrap text-white backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98]"
              >
                <YoutubeLogo size={20} weight="fill" />
                YouTube
              </a>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.25fr]">
            {reels.map((r, i) => (
              <Reveal key={r.src} delay={i * 0.08}>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[3/4] overflow-hidden rounded-3xl ring-1 ring-white/10"
                >
                  <Image
                    src={r.src}
                    alt={r.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-navy-deep shadow-lg transition group-hover:scale-110">
                    <Play size={18} weight="fill" />
                  </span>
                  <span className="absolute inset-x-5 bottom-5">
                    <span className="flex items-center gap-1.5 text-[15px] font-medium text-white">
                      <InstagramLogo size={16} />
                      {r.caption}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.16} className="sm:col-span-2 lg:col-span-1">
              <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-md">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-soft">
                  <YoutubeLogo size={26} weight="fill" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">New every week</h3>
                <p className="mt-2 text-white/70">Recent journeys on the KNN Travels channel:</p>
                <ul className="mt-6 grid gap-3">
                  {episodes.map((e) => (
                    <li key={e} className="flex gap-3 border-t border-white/10 pt-3 text-[15px] leading-snug text-white/90">
                      <Play size={16} weight="fill" className="mt-0.5 shrink-0 text-gold-soft" />
                      {e}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex items-center gap-2 self-start pt-8 text-[15px] font-semibold text-gold-soft hover:text-white"
                >
                  Watch on YouTube
                  <ArrowUpRight size={18} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
