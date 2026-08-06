"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { fetchAllPosts } from "@/lib/blog";

// Admin-only: all posts including drafts. Public pages fetch server-side.
export function useAllPosts() {
  const supabase = createClient();
  return useQuery({
    queryKey: ["blogPosts"],
    queryFn: () => fetchAllPosts(supabase),
    staleTime: 30 * 1000,
  });
}
