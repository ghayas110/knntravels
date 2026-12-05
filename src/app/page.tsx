import { Hero } from "@/components/home/Hero";
import { SocialStrip } from "@/components/home/SocialStrip";
import { Destinations } from "@/components/home/Destinations";
import { Featured } from "@/components/home/Featured";
import { PackagesSection } from "@/components/home/PackagesSection";
import { Services } from "@/components/home/Services";
import { About } from "@/components/home/About";
import { QuoteSection } from "@/components/home/QuoteSection";
import { site } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  url: "https://shaheenholidays.com",
  logo: "https://shaheenholidays.com/logo.jpg",
  telephone: "+923310404634",
  email: site.email,
  foundingDate: String(site.since),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 14, 2nd Floor, Business Avenue, Shahrah-e-Faisal",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <SocialStrip />
      <Destinations />
      <Featured />
      <PackagesSection />
      <Services />
      <About />
      <QuoteSection />
    </>
  );
}
