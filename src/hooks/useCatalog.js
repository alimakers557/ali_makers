"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import {
  fetchCategories,
  fetchCategoryBySlug,
  fetchProducts,
  fetchProductsByCategory,
  fetchProduct,
  fetchFeaturedProducts,
  fetchCategoryCounts,
  fetchStoreSettings,
} from "@/lib/queries";

const STALE_TIME = 60 * 1000; // 1 minute — keeps nav feeling instant while staying fresh

export function useCategories() {
  const supabase = createClient();
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => fetchCategories(supabase),
    staleTime: STALE_TIME,
  });
}

export function useCategoryCounts() {
  const supabase = createClient();
  return useQuery({
    queryKey: ["categoryCounts"],
    queryFn: () => fetchCategoryCounts(supabase),
    staleTime: STALE_TIME,
  });
}

export function useCategoryBySlug(slug) {
  const supabase = createClient();
  return useQuery({
    queryKey: ["category", slug],
    queryFn: () => fetchCategoryBySlug(supabase, slug),
    staleTime: STALE_TIME,
    enabled: !!slug,
  });
}

export function useAllProducts() {
  const supabase = createClient();
  return useQuery({
    queryKey: ["products"],
    queryFn: () => fetchProducts(supabase),
    staleTime: STALE_TIME,
  });
}

export function useProductsByCategory(slug) {
  const supabase = createClient();
  return useQuery({
    queryKey: ["products", slug],
    queryFn: () => fetchProductsByCategory(supabase, slug),
    staleTime: STALE_TIME,
    enabled: !!slug,
  });
}

export function useProduct(id) {
  const supabase = createClient();
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(supabase, id),
    staleTime: STALE_TIME,
    enabled: !!id,
  });
}

export function useFeaturedProducts(limit = 4) {
  const supabase = createClient();
  return useQuery({
    queryKey: ["featuredProducts", limit],
    queryFn: () => fetchFeaturedProducts(supabase, limit),
    staleTime: STALE_TIME,
  });
}

export function useStoreSettings() {
  const supabase = createClient();
  return useQuery({
    queryKey: ["storeSettings"],
    queryFn: () => fetchStoreSettings(supabase),
    // Always refetch on mount — this is tiny, cheap data, and it must reflect
    // changes made from a different tab/session (e.g. admin editing shipping
    // while the storefront is open elsewhere) rather than serving a stale cache.
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
}
