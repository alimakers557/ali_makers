"use client";

import Image from "next/image";
import Link from "next/link";
import { useAllProducts, useCategories, useCategoryCounts } from "@/hooks/useCatalog";
import { formatPrice } from "@/lib/data";

export default function OverviewTab({ onNavigate }) {
  const { data: products } = useAllProducts();
  const { data: categories } = useCategories();
  const { data: counts } = useCategoryCounts();

  const total = products?.length ?? 0;
  const priced = (products || []).filter((p) => p.price != null);
  const avg = priced.length ? priced.reduce((n, p) => n + p.price, 0) / priced.length : 0;
  const value = priced.reduce((n, p) => n + p.price, 0);
  const recent = (products || []).slice(0, 5);

  return (
    <div>
      <span className="eyebrow">Store management</span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Overview</h1>

      {/* stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Products", total],
          ["Categories", categories?.length ?? 0],
          ["Avg. price", formatPrice(avg)],
          ["Catalogue value", formatPrice(value)],
        ].map(([label, val]) => (
          <div key={label} className="rounded-2xl border border-border bg-surface p-5">
            <div className="text-sm text-muted">{label}</div>
            <div className="mt-2 text-2xl font-extrabold">{val}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr]">
        {/* recent products */}
        <div className="rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="font-bold">Recently added products</h2>
            <button onClick={() => onNavigate("products")} className="text-sm font-semibold text-pitch hover:underline">
              View all →
            </button>
          </div>
          <ul className="divide-y divide-border">
            {recent.length === 0 && (
              <li className="px-4 py-6 text-center text-sm text-muted">No products yet.</li>
            )}
            {recent.map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-4 py-3">
                <Link href={`/product/${p.id}`} className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                  <Image src={p.image} alt={p.name} fill sizes="40px" className="object-cover" />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-muted">{p.categoryName}</div>
                </div>
                <span className="text-sm font-semibold">
                  {p.price != null ? formatPrice(p.price) : (
                    <span className="rounded-full bg-pitch/15 px-2 py-0.5 text-xs font-semibold text-pitch">
                      Quote
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* category breakdown */}
        <div className="rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="font-bold">Categories</h2>
            <button onClick={() => onNavigate("categories")} className="text-sm font-semibold text-pitch hover:underline">
              Manage →
            </button>
          </div>
          <ul className="divide-y divide-border">
            {(categories || []).length === 0 && (
              <li className="px-4 py-6 text-center text-sm text-muted">No categories yet.</li>
            )}
            {categories?.map((c) => (
              <li key={c.id} className="flex items-center gap-3 px-4 py-3">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                  <Image src={c.image || "/products/football-hero.jpg"} alt={c.name} fill sizes="40px" className="object-cover" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{c.name}</div>
                </div>
                <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted">
                  {counts?.[c.id] || 0} products
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* quick actions */}
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={() => onNavigate("categories")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-pitch px-5 text-sm font-semibold text-ink"
        >
          + Add category
        </button>
        <button
          onClick={() => onNavigate("products")}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold hover:border-pitch"
        >
          + Add product
        </button>
      </div>
    </div>
  );
}
