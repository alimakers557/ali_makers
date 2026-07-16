import { cookies } from "next/headers";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/server";
import { fetchCategories, fetchCategoryCounts, fetchProducts } from "@/lib/queries";
import { getQueryClient } from "@/lib/get-query-client";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import ProductsContent from "@/components/products/ProductsContent";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata = {
  title: "Products",
  description:
    "Browse Ali Makers categories: football, goalkeeping gloves, sports uniforms and practice items.",
  alternates: { canonical: `${SITE_URL}/products` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/products`,
    siteName: SITE_NAME,
    title: "Products · Ali Makers",
    description:
      "Browse Ali Makers categories: football, goalkeeping gloves, sports uniforms and practice items.",
    images: [`${SITE_URL}/logo.jpeg`],
  },
};

export default async function ProductsPage() {
  const supabase = createClient(await cookies());
  const queryClient = getQueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["categories"],
      queryFn: () => fetchCategories(supabase),
    }),
    queryClient.prefetchQuery({
      queryKey: ["categoryCounts"],
      queryFn: () => fetchCategoryCounts(supabase),
    }),
    queryClient.prefetchQuery({
      queryKey: ["products"],
      queryFn: () => fetchProducts(supabase),
    }),
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", url: `${SITE_URL}/products` }])} />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductsContent />
      </HydrationBoundary>
    </>
  );
}
