"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Grid, { CardSkeleton } from "@/components/Skeleton";
import { useFeaturedProducts } from "@/hooks/useCatalog";

export default function FeaturedSection() {
  const { data: featured, isLoading, isError } = useFeaturedProducts(4);

  return (
    <section className="bg-surface-2/50">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Fresh off the pitch</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Featured products
            </h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-pitch hover:underline">
            Shop all →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {isLoading && <Grid count={4} />}
          {isError && (
            <p className="col-span-full text-center text-muted">
              Couldn&apos;t load products right now.
            </p>
          )}
          {featured?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
