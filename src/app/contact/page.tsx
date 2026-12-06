import type { Metadata } from "next";
import { EnvelopeSimple, Phone, WhatsappLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Plan your journey with KNN Travels. Call or WhatsApp ${site.phoneDisplay}, email ${site.email}, or follow the journeys on YouTube.`,
};

const channels = [
  { Icon: Phone, label: "Call", value: site.phoneDisplay, href: site.phoneHref },
  { Icon: WhatsappLogo, label: "WhatsApp", value: site.phoneDisplay, href: waLink(), external: true },
  { Icon: EnvelopeSimple, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: YoutubeLogo, label: "Watch the journeys", value: "youtube.com/@KNNTravels", href: site.social.youtube, external: true },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-16 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">Every journey starts with hello.</h1>
          <p className="mt-4 max-w-[45ch] text-lg text-ink-soft">
            Tell us the dream, the dates and who is coming along. Reach us from anywhere by phone, WhatsApp or email.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-4 rounded-3xl border border-line bg-surface p-5 transition hover:border-gold"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold/12 text-gold">
                    <Icon size={22} />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-soft">{label}</span>
                    <span className="block font-semibold text-ink group-hover:text-gold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
