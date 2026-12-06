import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, CalendarBlank, Check, MapPin, X } from "@phosphor-icons/react/dist/ssr";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PackageCard } from "@/components/PackageCard";
import { formatPKR, packages, scopeOf } from "@/lib/data";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title}, ${p.days} days`,
    description: p.summary,
    openGraph: { images: [`${p.image}&w=1200`] },
  };
}

function DetailSkeleton() {
  return (
    <div className="px-3 pt-2 sm:px-4" aria-hidden>
      <div className="mx-auto h-[420px] max-w-[1400px] animate-pulse rounded-[2rem] bg-surface-2 md:h-[520px]" />
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-5 w-2/3 animate-pulse rounded-full bg-surface-2" />
        <div className="h-5 w-1/2 animate-pulse rounded-full bg-surface-2" />
      </div>
    </div>
  );
}

export default function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <PackageDetail params={params} />
    </Suspense>
  );
}

async function PackageDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  if (!p) notFound();

  const related = packages.filter((x) => x.slug !== p.slug && scopeOf(x) === scopeOf(p) && x.category === p.category).slice(0, 3);

  return (
    <article>
      <section className="px-3 pt-2 sm:px-4">
        <div className="relative mx-auto flex min-h-[420px] max-w-[1400px] items-end overflow-hidden rounded-[2rem] bg-navy-deep md:min-h-[520px]">
          <Image src={`${p.image}&w=1600`} alt={p.title} fill preload sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1130]/90 via-[#0b1130]/30 to-transparent" />
          <div className="relative w-full px-6 pb-10 sm:px-10 lg:px-16">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md hover:bg-white/20"
            >
              <ArrowLeft size={16} weight="bold" /> All packages
            </Link>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">{p.title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-white/85">
              <span className="inline-flex items-center gap-2">
                <MapPin size={18} /> {p.region}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarBlank size={18} /> {p.days} days, {p.nights} nights
              </span>
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:px-8">
        <div>
          <p className="max-w-[65ch] text-xl leading-relaxed text-ink">{p.summary}</p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-ink">Included</h2>
              <ul className="mt-4 grid gap-3">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-ink-soft">
                    <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-gold" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ink">Not included</h2>
              <ul className="mt-4 grid gap-3">
                {p.excludes.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-ink-soft">
                    <X size={18} weight="bold" className="mt-0.5 shrink-0 text-ink-soft" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="mt-16 text-3xl font-semibold tracking-tight text-ink">Itinerary</h2>
          <ol className="relative mt-8 grid gap-8 border-l border-line pl-8">
            {p.itinerary.map((step) => (
              <li key={step.title} className="relative">
                <span className="absolute top-1.5 -left-[37px] size-3 rounded-full bg-gold ring-4 ring-bg" />
                <h3 className="font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 max-w-[60ch] text-[15px] leading-relaxed text-ink-soft">{step.detail}</p>
              </li>
            ))}
          </ol>

          {p.gallery.length > 1 && (
            <div className="mt-16 grid grid-cols-2 gap-4">
              {p.gallery.slice(0, 2).map((g, i) => (
                <div key={g} className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[4/5]" : "aspect-[4/5] mt-10"}`}>
                  <Image src={`${g}&w=900`} alt={`${p.title} photo ${i + 1}`} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-line bg-surface p-6">
            <p className="text-sm text-ink-soft">From, per person</p>
            <p className="mt-1 flex items-baseline gap-3">
              <span className="text-3xl font-semibold tracking-tight text-ink">{formatPKR(p.price)}</span>
              {p.wasPrice && <span className="text-ink-soft line-through">{formatPKR(p.wasPrice)}</span>}
            </p>
            <p className="mt-2 text-sm text-ink-soft">Final price depends on dates, hotel and airline.</p>
          </div>
          <div className="mt-4">
            <EnquiryForm packageTitle={`${p.title} (${p.days} days)`} defaultDestination={p.destination} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">You may also like</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <PackageCard p={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
