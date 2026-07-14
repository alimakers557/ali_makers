import Image from "next/image";
import Link from "next/link";

export default function CategoryCard({ category, count = 0 }) {
  return (
    <Link
      href={`/products/${category.slug}`}
      className="card-hover group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <div className="relative aspect-4/5 w-full overflow-hidden">
        <Image
          src={category.image || "/products/football-hero.jpg"}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="zoom-img object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
          {count} items
        </span>
        <h3 className="mt-2 text-xl font-bold tracking-tight">{category.name}</h3>
        <p className="mt-0.5 text-sm text-white/75">{category.tagline}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-pitch">
          Shop now
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
