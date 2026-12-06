import Link from "next/link";
import {
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  Phone,
  TiktokLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { destinations, services, site } from "@/lib/data";

const socials = [
  { href: site.social.facebook, label: "Facebook", Icon: FacebookLogo },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramLogo },
  { href: site.social.tiktok, label: "TikTok", Icon: TiktokLogo },
  { href: site.social.youtube, label: "YouTube", Icon: YoutubeLogo },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-8">
        <div className="max-w-sm">
          <Logo size={56} />
          <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
            A century on the road, from a nomad great-grandfather to today. We go beyond the tourist trail so every journey becomes part of your story.
          </p>
          {site.licence && (
            <p className="mt-4 inline-flex rounded-full border border-line px-4 py-1.5 text-sm font-medium text-ink">
              Licence No: {site.licence}
            </p>
          )}
          <ul className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-gold hover:text-gold"
                >
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">Services</h2>
          <ul className="mt-4 grid gap-2.5 text-[15px] text-ink-soft">
            {services.slice(0, 6).map((s) => (
              <li key={s.key}>
                <Link href={s.key === "umrah" ? "/packages?type=umrah" : "/visa"} className="hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">Destinations</h2>
          <ul className="mt-4 grid gap-2.5 text-[15px] text-ink-soft">
            {destinations.slice(0, 6).map((d) => (
              <li key={d.slug}>
                <Link href={`/packages?destination=${d.slug}`} className="hover:text-gold">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">Get in touch</h2>
          <ul className="mt-4 grid gap-4 text-[15px] text-ink-soft">
            <li className="flex gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-gold" />
              <a href={site.phoneHref} className="hover:text-ink">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <EnvelopeSimple size={20} className="mt-0.5 shrink-0 text-gold" />
              <a href={`mailto:${site.email}`} className="hover:text-ink">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <YoutubeLogo size={20} className="mt-0.5 shrink-0 text-gold" />
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                youtube.com/@KNNTravels
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 KNN Travels. All rights reserved.</p>
          <p>Beyond the tourist trail</p>
        </div>
      </div>
    </footer>
  );
}
