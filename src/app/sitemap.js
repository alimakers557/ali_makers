import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { fetchCategories, fetchProducts } from "@/lib/queries";
import { fetchPublishedPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

// Dynamic sitemap — always reflects whatever the admin has published.
export default async function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/products`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/blog`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ].map((r) => ({ ...r, lastModified: now }));

  let categories = [];
  let products = [];
  let posts = [];
  try {
    const supabase = createClient(await cookies());
    [categories, products, posts] = await Promise.all([
      fetchCategories(supabase),
      fetchProducts(supabase),
      fetchPublishedPosts(supabase),
    ]);
  } catch {
    // Never let a DB hiccup break the sitemap — serve static routes at minimum.
    return staticRoutes;
  }

  const categoryRoutes = categories.map((c) => ({
    url: `${SITE_URL}/products/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productRoutes = products.map((p) => ({
    url: `${SITE_URL}/product/${p.id}`,
    lastModified: p.createdAt ? new Date(p.createdAt) : now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const postRoutes = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...postRoutes];
}
