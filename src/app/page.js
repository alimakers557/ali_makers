import Link from "next/link";
import { cookies } from "next/headers";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/server";
import { fetchCategories, fetchCategoryCounts, fetchFeaturedProducts } from "@/lib/queries";
import { getQueryClient } from "@/lib/get-query-client";
import { SITE_URL } from "@/lib/site";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

const brandWords = ["Football", "Goalkeeping", "Uniforms", "Training", "Academy Kits", "Match Ready"];

export const metadata = {
  alternates: { canonical: SITE_URL },
};

export default async function Home() {
  const supabase = createClient(await cookies());
  const queryClient = getQueryClient();

  // fetchQuery (not prefetchQuery) for the two we need real values from —
  // the hero stats are derived from these so they can never go stale.
  const [categories, counts] = await Promise.all([
    queryClient.fetchQuery({
      queryKey: ["categories"],
      queryFn: () => fetchCategories(supabase),
    }),
    queryClient.fetchQuery({
      queryKey: ["categoryCounts"],
      queryFn: () => fetchCategoryCounts(supabase),
    }),
    queryClient.prefetchQuery({
      queryKey: ["featuredProducts", 4],
      queryFn: () => fetchFeaturedProducts(supabase, 4),
    }),
  ]);

  const categoryCount = categories?.length ?? 0;
  const productCount = Object.values(counts || {}).reduce((n, c) => n + c, 0);

  return (
    <div className="flex flex-col">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-background text-foreground">
        {/* soft brand glow for depth (theme-safe in both modes) */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-pitch/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-lime/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-24 sm:px-6 lg:min-h-[86vh] lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-8">
          {/* copy */}
          <div>
            <span className="eyebrow text-pitch">Your one-stop shop for all things football</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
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

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              {[
                [String(categoryCount), categoryCount === 1 ? "Category" : "Categories"],
                [String(productCount), productCount === 1 ? "Product" : "Products"],
                ["100%", "Player-tested"],
              ].map(([n, l]) => (
                <div key={l} className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-pitch">{n}</span>
                  <span className="text-muted">{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* hero video (9:16 vertical, centre-cropped into the 4/5 frame) */}
          <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-border bg-surface-2 shadow-2xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                // Poster paints instantly while the video loads, so the hero is
                // never blank — and it's what shows if autoplay is blocked.
                poster="/products/gloves-strike-blue.jpg"
                aria-label="Ali Makers football gear in action"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src="/hero-section.mp4" type="video/mp4" />
              </video>
            </div>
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

      {/* Server-prefetched cache → these render with real HTML for crawlers */}
      <HydrationBoundary state={dehydrate(queryClient)}>
        {/* ---------- CATEGORIES ---------- */}
        <CategorySection />

        {/* ---------- FEATURED PRODUCTS ---------- */}
        <FeaturedSection />
      </HydrationBoundary>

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
