"use client";

import Image from "next/image";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { deletePost, deleteBlogImage } from "@/lib/blog";
import { useAllPosts } from "@/hooks/useBlog";

export default function BlogTable({ onEdit }) {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const { data: posts, isLoading } = useAllPosts();

  const mutation = useMutation({
    mutationFn: async (post) => {
      await deletePost(supabase, post.id);
      if (post.coverImage) await deleteBlogImage(supabase, post.coverImage);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["blogPosts"] }),
  });

  return (
    <div className="rounded-2xl border border-border bg-surface">
      <div className="border-b border-border p-4">
        <h2 className="font-bold">Posts ({posts?.length ?? 0})</h2>
      </div>
      <ul className="divide-y divide-border">
        {isLoading && <li className="px-4 py-6 text-center text-sm text-muted">Loading…</li>}
        {!isLoading && posts?.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-muted">No posts yet.</li>
        )}
        {posts?.map((p) => (
          <li key={p.id} className="flex items-center gap-3 px-4 py-3">
            <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-2">
              {p.coverImage && <Image src={p.coverImage} alt="" fill sizes="64px" className="object-cover" />}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{p.title}</div>
              <div className="mt-0.5 flex items-center gap-2 text-xs">
                {p.published ? (
                  <span className="rounded-full bg-pitch/15 px-2 py-0.5 font-semibold text-pitch">Published</span>
                ) : (
                  <span className="rounded-full bg-surface-2 px-2 py-0.5 font-semibold text-muted">Draft</span>
                )}
                <span className="truncate text-muted">/blog/{p.slug}</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit?.(p)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-surface-2 hover:text-foreground"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if (confirm(`Delete "${p.title}"? This can't be undone.`)) mutation.mutate(p);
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
