import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";
import { knnPhotos, site, stats } from "@/lib/data";

// What a KNN Travels journey uncovers, in the founder's own words.
const pillars = ["Hidden places", "Ancient history", "Local cultures", "Food", "Extraordinary human stories"];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="text-sm font-medium tracking-[0.2em] text-gold uppercase">Our story</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            My great-grandfather was a nomad. A century later, I&rsquo;m still following the road.
          </h2>
          <div className="mt-6 grid max-w-[60ch] gap-4 text-lg leading-relaxed text-ink-soft">
            <p>
              I&rsquo;m <strong className="font-semibold text-ink">Khudai Noor Nasar</strong>. For more than 20 years
              I worked in journalism, reporting from some of the world&rsquo;s most challenging environments. The road
              has always been in my family, and it has never stopped teaching me.
            </p>
            <p>
              With KNN Travels, I go beyond the tourist trail to uncover hidden places, ancient history, local
              cultures, food, and extraordinary human stories. Every trip we plan carries that same curiosity, and the
              same care, so you come home with more than photographs: you come home with a story that becomes part of
              yours.
            </p>
          </div>
          <p className="mt-6 text-sm font-medium text-ink">
            Khudai Noor Nasar <span className="text-ink-soft">· Founder, KNN Travels</span>
          </p>

          <ul aria-label="What we uncover" className="mt-8 flex flex-wrap gap-2">
            {pillars.map((m) => (
              <li key={m} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-ink">
                {m}
              </li>
            ))}
          </ul>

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
              src={knnPhotos.portrait}
              alt="Khudai Noor Nasar, founder of KNN Travels, in a white shalwar kameez in front of a domed building"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-3xl border border-line bg-surface p-4 pr-6 shadow-[0_24px_50px_-24px_rgba(20,27,61,0.4)] sm:left-10">
            <LogoMark size={56} className="shrink-0" />
            <div>
              <p className="font-semibold text-ink">Every journey, a story</p>
              <p className="text-sm text-ink-soft">
                {site.licence ? `Licence No: ${site.licence}` : "Founded by Khudai Noor Nasar"}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
