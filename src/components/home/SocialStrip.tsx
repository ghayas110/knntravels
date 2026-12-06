import { FacebookLogo, InstagramLogo, TiktokLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/data";

const items = [
  { href: site.social.facebook, label: "Facebook", Icon: FacebookLogo },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramLogo },
  { href: site.social.tiktok, label: "TikTok", Icon: TiktokLogo },
  { href: site.social.youtube, label: "YouTube", Icon: YoutubeLogo },
];

export function SocialStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Follow the journey</h2>
          <p className="mt-1 text-[15px] text-ink-soft">Stories from our travellers, new Umrah dates and holiday offers, shared there first.</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {items.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Icon size={18} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
