import type { Metadata } from "next";
import { EnvelopeSimple, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit KNN Travels on Shahrah-e-Faisal, Karachi, or call and WhatsApp +92 331 0404634.",
};

const channels = [
  { Icon: Phone, label: "Call", value: site.phoneDisplay, href: site.phoneHref },
  { Icon: WhatsappLogo, label: "WhatsApp", value: site.phoneDisplay, href: waLink(), external: true },
  { Icon: EnvelopeSimple, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: MapPin, label: "Head office", value: site.address, href: site.mapUrl, external: true },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-16 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">Every journey starts with hello.</h1>
          <p className="mt-4 max-w-[45ch] text-lg text-ink-soft">
            Tell us the dream, the dates and who is coming along. Visit our office, or reach the team from anywhere by phone, WhatsApp or email.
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
          <div className="mt-6 overflow-hidden rounded-3xl border border-line">
            <iframe
              title="KNN Travels head office map"
              src="https://www.google.com/maps?q=Business+Avenue+Shahrah-e-Faisal+Karachi&output=embed"
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
