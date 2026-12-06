import type { Metadata } from "next";
import Image from "next/image";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services, visaCountries } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Visa Processing for 195 Countries",
  description:
    "Tourist, business, medical and visit visa processing from Karachi, Lahore and Islamabad, with mobile visa facility, courier and attestation.",
};

const steps = [
  { title: "Tell us the destination", body: "Share your travel plan and passport details by form, phone or WhatsApp." },
  { title: "File review", body: "A visa specialist checks your documents and tells you exactly what is missing." },
  { title: "Submission", body: "We book the appointment, prepare the file and guide you through biometrics." },
  { title: "Passport back", body: "Track your application and collect your passport, or have it couriered home." },
];

export default function VisaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-16 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">Visa processing</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-ink-soft">
          Every journey begins with a yes. Tourist, business, medical and family visit visas. A specialist calls you back within 24 hours.
        </p>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Popular visa destinations</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {visaCountries.map((c, i) => (
            <li key={c.code}>
              <Reveal delay={(i % 6) * 0.04} className="h-full">
                <a
                  href={waLink(`Assalam o Alaikum, I need help with a ${c.name} visa.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-3 rounded-3xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-gold"
                >
                  <span className="relative block h-9 w-12 overflow-hidden rounded-md ring-1 ring-line">
                    <Image src={`https://flagcdn.com/w80/${c.code}.png`} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-gold">{c.name}</span>
                    <span className="block text-sm text-ink-soft">{c.type}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-soft">
          Not listed? We file for 195 countries.{" "}
          <a
            href={waLink("Assalam o Alaikum, I need help with a visa.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-gold underline-offset-4"
          >
            <WhatsappLogo size={18} weight="fill" className="text-[#1f9d55]" /> Ask on WhatsApp
          </a>
        </p>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-navy text-[15px] font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {services
            .filter((s) => s.key !== "umrah" && s.key !== "tickets")
            .map((s) => (
              <div key={s.key} className="rounded-3xl bg-surface-2 p-5">
                <span className="text-gold">
                  <ServiceIcon name={s.key} size={28} />
                </span>
                <h3 className="mt-3 font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
        </div>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Get a visa consultation</h2>
          <p className="mt-4 max-w-[45ch] text-lg text-ink-soft">No obligation. Pick &ldquo;Visa only&rdquo; if you do not need a package.</p>
        </div>
        <EnquiryForm defaultDestination="visa" />
      </section>
    </div>
  );
}
