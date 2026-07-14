"use client";

import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import Grid, { CategorySkeleton } from "@/components/Skeleton";
import { useCategories, useCategoryCounts } from "@/hooks/useCatalog";

export default function CategorySection() {
  const { data: categories, isLoading, isError } = useCategories();
  const { data: counts } = useCategoryCounts();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Browse the range</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Shop by category
          </h2>
        </div>
        <Link href="/products" className="text-sm font-semibold text-pitch hover:underline">
          View all →
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading && <Grid count={4} Component={CategorySkeleton} />}
        {isError && (
          <p className="col-span-full text-center text-muted">
            Couldn&apos;t load categories right now.
          </p>
        )}
        {categories?.map((c) => (
          <CategoryCard key={c.slug} category={c} count={counts?.[c.id] || 0} />
        ))}
      </div>
    </section>
  );
}
