import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-32 text-center">
      <span className="text-7xl font-extrabold text-pitch">404</span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Off the pitch</h1>
      <p className="mt-3 text-muted">
        We couldn&apos;t find that page. It may have been moved or never existed.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="inline-flex h-12 items-center rounded-full bg-pitch px-7 font-semibold text-ink">
          Back home
        </Link>
        <Link href="/products" className="inline-flex h-12 items-center rounded-full border border-border px-7 font-semibold hover:border-pitch">
          Shop products
        </Link>
      </div>
    </div>
  );
}
