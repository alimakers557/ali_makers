"use client";

import Image from "next/image";
import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { deleteProduct } from "@/lib/queries";
import { useAllProducts, useCategories } from "@/hooks/useCatalog";
import { formatPrice } from "@/lib/data";

export default function ProductsTable({ onEdit }) {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const { data: products, isLoading } = useAllProducts();
  const { data: categories } = useCategories();
  const [filter, setFilter] = useState("all");

  const mutation = useMutation({
    mutationFn: (id) => deleteProduct(supabase, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["featuredProducts"] });
      queryClient.invalidateQueries({ queryKey: ["categoryCounts"] });
    },
  });

  const visible = (products || []).filter((p) => filter === "all" || p.category === filter);

  return (
    <div className="rounded-2xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <h2 className="font-bold">Products ({visible.length})</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-pitch"
        >
          <option value="all">All categories</option>
          {categories?.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted">
            <tr className="border-b border-border">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-muted">Loading…</td></tr>
            )}
            {!isLoading && visible.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-muted">No products yet.</td></tr>
            )}
            {visible.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-surface-2/60">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                      <Image src={p.image} alt={p.name} fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{p.categoryName}</td>
                <td className="px-4 py-3 font-semibold">
                  {p.price != null ? (
                    formatPrice(p.price)
                  ) : (
                    <span className="rounded-full bg-pitch/15 px-2 py-0.5 text-xs font-semibold text-pitch">
                      Quote
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      onClick={() => onEdit?.(p)}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-surface-2 hover:text-foreground"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => mutation.mutate(p.id)}
                      disabled={mutation.isPending}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-500 hover:bg-red-500/10 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
