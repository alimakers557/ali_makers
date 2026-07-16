import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { fetchCategories } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "About",
  description:
    "Ali Makers is your one-stop shop for all things football — high-quality, customized gear for players at all levels.",
  alternates: { canonical: `${SITE_URL}/about` },
};

const tags = ["Sport & recreation", "Wholesale & supply shop", "Apparel & clothing"];

const values = [
  {
    title: "Built by players",
    body: "Every product is tested on real pitches by real keepers and outfield players before it earns the Ali Makers badge.",
    icon: "M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.8 5.9 20l1.5-6.5-5-4.3 6.6-.6L12 2z",
  },
  {
    title: "Honest pricing",
    body: "Pro-grade gear shouldn't cost a fortune. We keep margins fair so more players can afford to play their best.",
    icon: "M12 3v18M7 8h7a3 3 0 010 6H7",
  },
  {
    title: "Team-ready",
    body: "From a single pair of gloves to a full academy kit-out, we scale with your club and deliver on time.",
    icon: "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0",
  },
];

export default async function AboutPage() {
  // Real category count, so the stat can't drift when the admin adds one.
  let categoryCount = 0;
  try {
    const supabase = createClient(await cookies());
    const categories = await fetchCategories(supabase);
    categoryCount = categories.length;
  } catch {
    // Stat degrades gracefully rather than breaking the page.
  }

  return (
    <div>
      {/* hero */}
      <section className="relative overflow-hidden bg-background text-foreground">
        <div className="absolute inset-0">
          <Image src="/products/ball-bag-set.jpg" alt="" fill priority sizes="100vw" className="hero-media object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-background/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <span className="eyebrow text-pitch">Our story</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Your one-stop shop for all things football.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            We&apos;re dedicated to providing high-quality, customized gear for players
            at all levels — from your first kickabout to match day with the club.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* story */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="eyebrow">Welcome to Ali Makers</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            Gear that fits your game.
          </h2>
          <div className="mt-5 space-y-4 leading-7 text-muted">
            <p>
              We offer a wide range of products, including football, GK gloves, bags,
              socks and other accessories — everything a player or a club needs, all
              in one place.
            </p>
            <p>
              Our focus on customization means you can create gear that fits your
              style, your preferences, and your level of performance.
            </p>
            <p>
              Whether you&apos;re looking for advice on selecting the right gear or
              need help with customization, we&apos;re here for you.
            </p>
          </div>
        </div>

        <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-border">
          <Image
            src="/products/ball-carrier-pro.jpg"
            alt="Ali Makers ball carrier kit on the pitch"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* values */}
      <section className="bg-surface-2/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">What we stand for</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Our values</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-surface p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-pitch/15 text-pitch">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={v.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* stats + CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            ["5k+", "Players kitted"],
            ["120+", "Clubs & academies"],
            [String(categoryCount), categoryCount === 1 ? "Product category" : "Product categories"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-2xl border border-border bg-surface p-6 text-center">
              <div className="text-3xl font-extrabold text-pitch">{n}</div>
              <div className="mt-1 text-sm text-muted">{l}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-border bg-surface p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-xl font-bold">Ready to kit up?</h3>
            <p className="mt-1 text-muted">Browse the full range or talk to us about team orders.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/products" className="inline-flex h-11 items-center rounded-full bg-pitch px-6 font-semibold text-ink">
              Shop now
            </Link>
            <Link href="/contact" className="inline-flex h-11 items-center rounded-full border border-border px-6 font-semibold hover:border-pitch">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
