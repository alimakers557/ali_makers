"use client";

import Image from "next/image";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { deleteCategory } from "@/lib/queries";
import { useCategories, useCategoryCounts } from "@/hooks/useCatalog";

export default function CategoriesTable({ onEdit }) {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const { data: categories, isLoading } = useCategories();
  const { data: counts } = useCategoryCounts();

  const mutation = useMutation({
    mutationFn: (id) => deleteCategory(supabase, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["categoryCounts"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["featuredProducts"] });
    },
  });

  return (
    <div className="rounded-2xl border border-border bg-surface">
      <div className="border-b border-border p-4">
        <h2 className="font-bold">Categories ({categories?.length ?? 0})</h2>
      </div>

      <ul className="divide-y divide-border">
        {isLoading && <li className="px-4 py-6 text-center text-sm text-muted">Loading…</li>}
        {!isLoading && categories?.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-muted">No categories yet.</li>
        )}
        {categories?.map((c) => (
          <li key={c.id} className="flex items-center gap-3 px-4 py-3">
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-surface-2">
              <Image src={c.image || "/products/football-hero.jpg"} alt={c.name} fill sizes="44px" className="object-cover" />
            </span>
            <div className="flex-1">
              <div className="font-medium">{c.name}</div>
              <div className="text-xs text-muted">{counts?.[c.id] || 0} products</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit?.(c)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-surface-2 hover:text-foreground"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if ((counts?.[c.id] || 0) > 0 &&
                    !confirm(`This deletes ${counts[c.id]} product(s) in "${c.name}" too. Continue?`)) {
                    return;
                  }
                  mutation.mutate(c.id);
                }}
                disabled={mutation.isPending}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-500 hover:bg-red-500/10 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
