import { cookies } from "next/headers";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/server";
import {
  fetchCategoryBySlug,
  fetchCategories,
  fetchProductsByCategory,
} from "@/lib/queries";
import { getQueryClient } from "@/lib/get-query-client";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import CategoryContent from "@/components/products/CategoryContent";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonld";

export async function generateMetadata({ params }) {
  const { category } = await params;
  const supabase = createClient(await cookies());
  const cat = await fetchCategoryBySlug(supabase, category);
  if (!cat) return { title: "Category not found" };

  const url = `${SITE_URL}/products/${category}`;
  const image = cat.image?.startsWith("http") ? cat.image : `${SITE_URL}${cat.image}`;

  return {
    title: cat.name,
    description: cat.description || undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: cat.name,
      description: cat.description || undefined,
      images: [image],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const supabase = createClient(await cookies());
  const queryClient = getQueryClient();

  const cat = await queryClient.fetchQuery({
    queryKey: ["category", category],
    queryFn: () => fetchCategoryBySlug(supabase, category),
  });

  const products = await queryClient.fetchQuery({
    queryKey: ["products", category],
    queryFn: () => fetchProductsByCategory(supabase, category),
  });

  await queryClient.prefetchQuery({
    queryKey: ["categories"],
    queryFn: () => fetchCategories(supabase),
  });

  return (
    <>
      {cat && (
        <>
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Products", url: `${SITE_URL}/products` },
              { name: cat.name, url: `${SITE_URL}/products/${category}` },
            ])}
          />
          <JsonLd data={itemListJsonLd(products || [])} />
        </>
      )}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <CategoryContent slug={category} />
      </HydrationBoundary>
    </>
  );
}
