import Image from "next/image";
import { visaCountries } from "@/lib/data";

// Single marquee on the home page: shows breadth of visa coverage at a glance.
export function FlagMarquee() {
  const row = [...visaCountries, ...visaCountries];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul className="animate-marquee flex w-max gap-3 py-2">
        {row.map((c, i) => (
          <li
            key={`${c.code}-${i}`}
            aria-hidden={i >= visaCountries.length}
            className="flex items-center gap-3 rounded-full border border-line bg-surface py-2 pr-5 pl-2"
          >
            <span className="relative block size-8 overflow-hidden rounded-full ring-1 ring-line">
              <Image src={`https://flagcdn.com/w80/${c.code}.png`} alt="" fill sizes="32px" className="object-cover" />
            </span>
            <span className="text-sm font-medium whitespace-nowrap text-ink">{c.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
