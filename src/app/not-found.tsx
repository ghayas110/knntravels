import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
      <h1 className="text-4xl font-semibold tracking-tight text-ink">This page took a different flight</h1>
      <p className="mt-4 text-lg text-ink-soft">The link may be old. Our packages and visa services are a click away.</p>
      <Link href="/" className="mt-8 rounded-full bg-navy px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-navy-deep">
        Back to home
      </Link>
    </div>
  );
}
