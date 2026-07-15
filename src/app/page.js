import Image from "next/image";
import Link from "next/link";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";

const brandWords = ["Football", "Goalkeeping", "Uniforms", "Training", "Academy Kits", "Match Ready"];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-background text-foreground">
        <div className="absolute inset-0">
          <Image
            src="/products/football-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-media object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/30" />
          <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
          <span className="eyebrow text-pitch">Your one-stop shop for all things football</span>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Gear that keeps up with your{" "}
            <span className="text-pitch">game.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            High-quality, customized gear for players at all levels — football,
            GK gloves, bags, socks and more. Built to fit your style, your
            preferences, your level of play.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-pitch px-7 font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              Shop Products
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center rounded-full border border-border px-7 font-semibold text-foreground transition-colors hover:border-pitch hover:bg-foreground/5"
            >
              Our Story
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            {[
              ["4", "Categories"],
              ["20+", "Products"],
              ["100%", "Player-tested"],
            ].map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-pitch">{n}</span>
                <span className="text-muted">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BRAND MARQUEE ---------- */}
      <section className="border-y border-border bg-surface-2 py-4">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
            {[...brandWords, ...brandWords].map((w, i) => (
              <span key={i} className="flex items-center gap-8 text-lg font-bold uppercase tracking-wide text-muted">
                {w}
                <span className="text-pitch">●</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CATEGORIES ---------- */}
      <CategorySection />

      {/* ---------- FEATURED PRODUCTS ---------- */}
      <FeaturedSection />

      {/* ---------- CTA ---------- */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center text-white sm:px-16">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-pitch/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-lime/10 blur-3xl" />
          <div className="relative">
            <span className="eyebrow text-pitch">Team orders welcome</span>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Kitting out a whole club? Let&apos;s make it happen.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Custom uniforms, bulk balls and full training sets at team pricing.
              Tell us what you need and we&apos;ll sort the rest.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-pitch px-7 font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              Get a team quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
