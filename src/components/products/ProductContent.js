"use client";

import Link from "next/link";
import BackButton from "@/components/BackButton";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/products/ProductGallery";
import Grid, { CardSkeleton } from "@/components/Skeleton";
import { useProduct, useProductsByCategory } from "@/hooks/useCatalog";
import { formatPrice } from "@/lib/data";
import { buildQuotationRequestLink } from "@/lib/whatsapp";

export default function ProductContent({ id }) {
  const { data: product, isLoading, isFetched } = useProduct(id);
  const { data: categoryProducts } = useProductsByCategory(product?.category);

  if (isFetched && !product) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Product not found</h1>
        <p className="mt-3 text-muted">This product doesn&apos;t exist or was removed.</p>
        <Link href="/products" className="mt-8 inline-flex h-12 items-center rounded-full bg-pitch px-7 font-semibold text-ink">
          Back to products
        </Link>
      </div>
    );
  }

  if (isLoading || !product) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-3xl bg-surface-2" />
          <div className="space-y-4">
            <div className="h-4 w-24 animate-pulse rounded bg-surface-2" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-surface-2" />
            <div className="h-24 w-full animate-pulse rounded bg-surface-2" />
          </div>
        </div>
      </div>
    );
  }

  const related = (categoryProducts || []).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <BackButton fallbackHref={`/products/${product.category}`} />

      {/* breadcrumb */}
      <nav className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link href="/products" className="hover:text-pitch">Products</Link>
        <span>/</span>
        <Link href={`/products/${product.category}`} className="hover:text-pitch">
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* gallery */}
        <ProductGallery images={product.images} name={product.name} badge={product.badge} />

        {/* details */}
        <div className="flex flex-col">
          <Link
            href={`/products/${product.category}`}
            className="eyebrow hover:underline"
          >
            {product.categoryName}
          </Link>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-sm text-pitch">In stock</span>
          </div>

          {product.price != null ? (
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-extrabold">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-xl text-muted line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
          ) : (
            <p className="mt-6 text-lg font-semibold text-pitch">Price on request</p>
          )}

          <p className="mt-6 leading-7 text-muted">{product.description}</p>

          <ul className="mt-6 space-y-2 text-sm">
            {[
              "Player-tested, match-ready quality",
              "Fast dispatch — ships within 48 hours",
              "30-day easy returns",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-pitch/15 text-pitch">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {f}
              </li>
            ))}
          </ul>

          {product.price != null ? (
            <AddToCart product={product} />
          ) : (
            <a
              href={buildQuotationRequestLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-pitch px-6 font-semibold text-ink transition-colors hover:bg-pitch-dark"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.47 1.33 4.98L2 22l5.2-1.36a9.9 9.9 0 004.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2z" />
              </svg>
              Get a quotation on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* related */}
      <section className="mt-20">
        <h2 className="text-2xl font-extrabold tracking-tight">You might also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {!categoryProducts && <Grid count={4} />}
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
