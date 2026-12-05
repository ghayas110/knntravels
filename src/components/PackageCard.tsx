import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarBlank, MapPin } from "@phosphor-icons/react/dist/ssr";
import { formatPKR, type Package } from "@/lib/data";

export function PackageCard({ p }: { p: Package }) {
  return (
    <Link
      href={`/packages/${p.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,27,61,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        <Image
          src={`${p.image}&w=800`}
          alt={p.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-sm text-ink-soft">
          <MapPin size={16} className="text-gold" />
          {p.region}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-soft">{p.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            <p className="flex items-center gap-1.5 text-sm text-ink-soft">
              <CalendarBlank size={16} />
              {p.days} days
            </p>
            {p.wasPrice && <p className="mt-1 text-sm text-ink-soft line-through">{formatPKR(p.wasPrice)}</p>}
            <p className={`${p.wasPrice ? "" : "mt-1"} text-lg font-semibold whitespace-nowrap text-ink`}>
              {formatPKR(p.price)}
            </p>
          </div>
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink transition group-hover:bg-gold group-hover:text-on-gold">
            <ArrowUpRight size={18} weight="bold" />
          </span>
        </div>
      </div>
    </Link>
  );
}
