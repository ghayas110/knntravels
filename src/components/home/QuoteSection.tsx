import Image from "next/image";
import { EnvelopeSimple, Phone, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { img, site } from "@/lib/data";

export function QuoteSection() {
  return (
    <section id="contact" className="px-3 sm:px-4">
      <div className="relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-surface-2 py-16 md:py-24">
        <Image
          src={`${img.beach}&w=1800`}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-25 dark:opacity-15"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-surface-2 via-surface-2/90 to-surface-2/40" />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">Begin your journey</h2>
            <p className="mt-4 max-w-[45ch] text-lg leading-relaxed text-ink-soft">
              Tell us where your heart is pulling you. We will send a free quote for flights, hotels and visa together.
            </p>
            <ul className="mt-10 grid gap-5">
              <li>
                <a href={site.phoneHref} className="group flex items-center gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-surface text-gold">
                    <Phone size={22} />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-soft">Call or WhatsApp</span>
                    <span className="block font-semibold text-ink group-hover:text-gold">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-surface text-gold">
                    <EnvelopeSimple size={22} />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-soft">Email</span>
                    <span className="block font-semibold text-ink group-hover:text-gold">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-gold">
                    <YoutubeLogo size={22} />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-soft">Watch the journeys</span>
                    <span className="block font-semibold text-ink group-hover:text-gold">youtube.com/@KNNTravels</span>
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
