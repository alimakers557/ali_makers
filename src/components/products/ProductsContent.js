"use client";

import CategoryCard from "@/components/CategoryCard";
import Grid, { CategorySkeleton } from "@/components/Skeleton";
import { useCategories, useCategoryCounts, useAllProducts } from "@/hooks/useCatalog";

export default function ProductsContent() {
  const { data: categories, isLoading, isError } = useCategories();
  const { data: counts } = useCategoryCounts();
  const { data: allProducts } = useAllProducts();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* header */}
      <div className="max-w-2xl">
        <span className="eyebrow">Full range</span>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Products
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Start with a category to see everything inside it. {allProducts?.length ?? "—"} products
          across {categories?.length ?? "—"} categories, all player-tested.
        </p>
      </div>

      {/* category grid */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
    </div>
  );
}
