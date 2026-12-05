import Image from "next/image";
import Link from "next/link";

export function Logo({ size = 48, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Shaheen Holidays home">
      <span
        className="relative block shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40 transition-transform duration-500 group-hover:rotate-[-6deg]"
        style={{ width: size, height: size }}
      >
        <Image src="/logo.jpg" alt="" fill sizes={`${size}px`} className="scale-[1.08] object-cover" />
      </span>
      {withText && (
        <span className="leading-tight">
          <span className="block text-lg font-semibold tracking-tight text-ink">
            Shaheen <span className="text-gold">Holidays</span>
          </span>
          <span className="block text-xs text-ink-soft">Travel &amp; Tours</span>
        </span>
      )}
    </Link>
  );
}
