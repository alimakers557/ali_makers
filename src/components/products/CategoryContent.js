"use client";

import Link from "next/link";
import BackButton from "@/components/BackButton";
import ProductCard from "@/components/ProductCard";
import Grid, { CardSkeleton } from "@/components/Skeleton";
import { useCategories, useCategoryBySlug, useProductsByCategory } from "@/hooks/useCatalog";

export default function CategoryContent({ slug }) {
  const { data: categories } = useCategories();
  const { data: category, isLoading: catLoading, isFetched: catFetched } = useCategoryBySlug(slug);
  const { data: items, isLoading: itemsLoading } = useProductsByCategory(slug);

  if (catFetched && !category) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Category not found</h1>
        <p className="mt-3 text-muted">This category doesn&apos;t exist or was removed.</p>
        <Link href="/products" className="mt-8 inline-flex h-12 items-center rounded-full bg-pitch px-7 font-semibold text-ink">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/products" />

      {/* breadcrumb */}
      <nav className="mt-4 flex items-center gap-2 text-sm text-muted">
        <Link href="/products" className="hover:text-pitch">Products</Link>
        <span>/</span>
        <span className="text-foreground">{category?.name || "…"}</span>
      </nav>

      {/* header */}
      {catLoading ? (
        <div className="mt-4 h-20 max-w-2xl animate-pulse rounded-2xl bg-surface-2" />
      ) : (
        <div className="mt-4 max-w-2xl">
          <span className="eyebrow">{category?.tagline}</span>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {category?.name}
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted">{category?.description}</p>
        </div>
      )}

      {/* category switcher rail */}
      <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
        {categories?.map((c) => (
          <Link
            key={c.slug}
            href={`/products/${c.slug}`}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              c.slug === slug
                ? "border-pitch bg-pitch text-ink"
                : "border-border text-muted hover:border-pitch hover:text-foreground"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {/* products */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-muted">{items?.length ?? "—"} products</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {itemsLoading && <Grid count={8} />}
        {!itemsLoading && items?.length === 0 && (
          <p className="col-span-full rounded-2xl border border-dashed border-border p-12 text-center text-muted">
            No products in this category yet — check back soon.
          </p>
        )}
        {items?.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
