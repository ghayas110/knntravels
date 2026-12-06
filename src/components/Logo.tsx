import Link from "next/link";

/*
  KNN Travels mark: a winding dotted path that rises from a starting point to a guiding star.
  It reads as "the road of a life journey". Colours are fixed (navy badge, gold path) so the
  mark looks the same on light and dark backgrounds.
*/
export function LogoMark({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="32" r="32" fill="#1b2556" />
      <circle cx="32" cy="32" r="27.5" fill="none" stroke="#c9a54c" strokeOpacity="0.35" strokeWidth="1" />
      <path
        d="M15 47 C 21 33, 33 47, 37 34 S 42 24, 44 22"
        fill="none"
        stroke="#c9a54c"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="0.1 5.2"
      />
      <circle cx="15" cy="47" r="3.2" fill="#c9a54c" />
      <path d="M46 9 L48.6 16.4 L56 19 L48.6 21.6 L46 29 L43.4 21.6 L36 19 L43.4 16.4 Z" fill="#ddbd6b" />
    </svg>
  );
}

export function Logo({ size = 48, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="KNN Travels home">
      <LogoMark
        size={size}
        className="shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg]"
      />
      {withText && (
        <span className="leading-tight">
          <span className="block text-lg font-semibold tracking-tight text-ink">
            KNN <span className="text-gold">Travels</span>
          </span>
          <span className="block text-xs whitespace-nowrap text-ink-soft">Every journey, a story</span>
        </span>
      )}
    </Link>
  );
}
